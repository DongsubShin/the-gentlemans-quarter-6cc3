import { Entity, Column, OneToOne, JoinColumn, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { Booking } from '../../bookings/entities/booking.entity';
import { QueueEntry } from '../../queue/entities/queue-entry.entity';
import { Notification } from '../../notifications/entities/notification.entity';

@Entity('clients')
export class Client extends BaseEntity {
  @Column({ name: 'user_id', nullable: true })
  @Index('idx_client_user_id')
  userId: string | null;

  @OneToOne(() => User, (user) => user.client)
  @JoinColumn({ name: 'user_id' })
  user: User | null;

  @Column({ name: 'phone_number' })
  @Index('idx_client_phone', { unique: true })
  phoneNumber: string;

  @Column({ name: 'visit_count', default: 0 })
  visitCount: number;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @OneToMany(() => Booking, (booking) => booking.client)
  bookings: Booking[];

  @OneToMany(() => QueueEntry, (queueEntry) => queueEntry.client)
  queueEntries: QueueEntry[];

  @OneToMany(() => Notification, (notification) => notification.client)
  notifications: Notification[];
}