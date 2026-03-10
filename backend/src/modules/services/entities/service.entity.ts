import { Entity, Column, OneToMany, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Booking } from '../../bookings/entities/booking.entity';

@Entity('services')
export class Service extends BaseEntity {
  @Column()
  @Index('idx_service_name')
  name: string;

  @Column({ type: 'int' })
  duration: number; // in minutes

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column()
  category: string;

  @OneToMany(() => Booking, (booking) => booking.service)
  bookings: Booking[];
}