import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Barber } from '../../barbers/entities/barber.entity';
import { Client } from '../../clients/entities/client.entity';

export enum QueueStatus {
  WAITING = 'waiting',
  SERVING = 'serving',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('queue_entries')
export class QueueEntry extends BaseEntity {
  @Column({ name: 'client_id' })
  @Index('idx_queue_client')
  clientId: string;

  @ManyToOne(() => Client, (client) => client.queueEntries)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ name: 'barber_id', nullable: true })
  @Index('idx_queue_barber')
  barberId: string | null;

  @ManyToOne(() => Barber, (barber) => barber.queueEntries)
  @JoinColumn({ name: 'barber_id' })
  barber: Barber | null;

  @Column({ type: 'int' })
  position: number;

  @Column({
    type: 'enum',
    enum: QueueStatus,
    default: QueueStatus.WAITING,
  })
  @Index('idx_queue_status')
  status: QueueStatus;

  @Column({ name: 'estimated_wait', type: 'int', default: 0 })
  estimatedWait: number; // in minutes
}