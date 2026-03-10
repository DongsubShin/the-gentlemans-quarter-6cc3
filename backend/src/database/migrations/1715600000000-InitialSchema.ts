import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1715600000000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Enums
        await queryRunner.query(`CREATE TYPE "user_role_enum" AS ENUM('admin', 'barber', 'client')`);
        await queryRunner.query(`CREATE TYPE "booking_status_enum" AS ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show')`);
        await queryRunner.query(`CREATE TYPE "queue_status_enum" AS ENUM('waiting', 'serving', 'completed', 'cancelled')`);
        await queryRunner.query(`CREATE TYPE "notification_type_enum" AS ENUM('sms', 'email')`);
        await queryRunner.query(`CREATE TYPE "notification_status_enum" AS ENUM('pending', 'sent', 'failed')`);
        await queryRunner.query(`CREATE TYPE "payment_status_enum" AS ENUM('pending', 'paid', 'refunded', 'failed')`);

        // Users
        await queryRunner.query(`
            CREATE TABLE "users" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "email" varchar UNIQUE NOT NULL,
                "password" varchar NOT NULL,
                "full_name" varchar NOT NULL,
                "role" "user_role_enum" DEFAULT 'client',
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);
        await queryRunner.query(`CREATE INDEX "idx_user_email" ON "users"("email")`);

        // Barbers
        await queryRunner.query(`
            CREATE TABLE "barbers" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "user_id" uuid NOT NULL REFERENCES "users"("id"),
                "specialties" text[] DEFAULT '{}',
                "working_hours" jsonb DEFAULT '{}',
                "is_active" boolean DEFAULT true,
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);
        await queryRunner.query(`CREATE INDEX "idx_barber_user_id" ON "barbers"("user_id")`);

        // Clients
        await queryRunner.query(`
            CREATE TABLE "clients" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "user_id" uuid REFERENCES "users"("id"),
                "phone_number" varchar UNIQUE NOT NULL,
                "visit_count" int DEFAULT 0,
                "notes" text,
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);
        await queryRunner.query(`CREATE INDEX "idx_client_phone" ON "clients"("phone_number")`);

        // Services
        await queryRunner.query(`
            CREATE TABLE "services" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "name" varchar NOT NULL,
                "duration" int NOT NULL,
                "price" decimal(10,2) NOT NULL,
                "category" varchar NOT NULL,
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);

        // Bookings
        await queryRunner.query(`
            CREATE TABLE "bookings" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "barber_id" uuid NOT NULL REFERENCES "barbers"("id"),
                "client_id" uuid NOT NULL REFERENCES "clients"("id"),
                "service_id" uuid NOT NULL REFERENCES "services"("id"),
                "start_time" timestamp NOT NULL,
                "end_time" timestamp NOT NULL,
                "status" "booking_status_enum" DEFAULT 'pending',
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);

        // Queue
        await queryRunner.query(`
            CREATE TABLE "queue_entries" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "client_id" uuid NOT NULL REFERENCES "clients"("id"),
                "barber_id" uuid REFERENCES "barbers"("id"),
                "position" int NOT NULL,
                "status" "queue_status_enum" DEFAULT 'waiting',
                "estimated_wait" int DEFAULT 0,
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);

        // Notifications
        await queryRunner.query(`
            CREATE TABLE "notifications" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "client_id" uuid NOT NULL REFERENCES "clients"("id"),
                "type" "notification_type_enum" NOT NULL,
                "message" text NOT NULL,
                "scheduled_at" timestamp NOT NULL,
                "sent_at" timestamp,
                "status" "notification_status_enum" DEFAULT 'pending',
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);

        // Payments
        await queryRunner.query(`
            CREATE TABLE "payments" (
                "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
                "booking_id" uuid UNIQUE NOT NULL REFERENCES "bookings"("id"),
                "amount" decimal(10,2) NOT NULL,
                "stripe_id" varchar,
                "status" "payment_status_enum" DEFAULT 'pending',
                "created_at" timestamp DEFAULT now(),
                "updated_at" timestamp DEFAULT now(),
                "deleted_at" timestamp
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "payments"`);
        await queryRunner.query(`DROP TABLE "notifications"`);
        await queryRunner.query(`DROP TABLE "queue_entries"`);
        await queryRunner.query(`DROP TABLE "bookings"`);
        await queryRunner.query(`DROP TABLE "services"`);
        await queryRunner.query(`DROP TABLE "clients"`);
        await queryRunner.query(`DROP TABLE "barbers"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "payment_status_enum"`);
        await queryRunner.query(`DROP TYPE "notification_status_enum"`);
        await queryRunner.query(`DROP TYPE "notification_type_enum"`);
        await queryRunner.query(`DROP TYPE "queue_status_enum"`);
        await queryRunner.query(`DROP TYPE "booking_status_enum"`);
        await queryRunner.query(`DROP TYPE "user_role_enum"`);
    }
}