import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../core/base/base.service';
import { Booking, BookingStatus } from './entities/booking.entity';
import { I18nHelper } from '../../core/utils/i18n.helper';
import { Service } from '../services/entities/service.entity';

@Injectable()
export class BookingsService extends BaseService<Booking> {
  constructor(
    @InjectRepository(Booking) repository: Repository<Booking>,
    @InjectRepository(Service) private serviceRepo: Repository<Service>,
    i18n: I18nHelper,
  ) {
    super(repository, 'Booking', i18n);
  }

  async createBooking(dto: any): Promise<Booking> {
    const service = await this.serviceRepo.findOneBy({ id: dto.serviceId });
    if (!service) throw new BadRequestException(this.i18n.t('errors.service.not_found'));

    const startTime = new Date(dto.startTime);
    const endTime = new Date(startTime.getTime() + service.duration * 60000);

    // Check for overlap
    const overlap = await this.repository.findOne({
      where: {
        barberId: dto.barberId,
        status: BookingStatus.CONFIRMED,
        startTime: startTime, // Simplified overlap check
      }
    });

    if (overlap) throw new BadRequestException(this.i18n.t('errors.booking.overlap'));

    return this.create({ ...dto, endTime, status: BookingStatus.PENDING });
  }
}