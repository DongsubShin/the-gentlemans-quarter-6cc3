import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification, NotificationStatus, NotificationType } from './entities/notification.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification) private repo: Repository<Notification>
  ) {}

  async scheduleReminder(clientId: string, message: string, scheduledAt: Date) {
    const notification = this.repo.create({
      clientId,
      message,
      scheduledAt,
      type: NotificationType.SMS,
      status: NotificationStatus.PENDING
    });
    return this.repo.save(notification);
  }
}