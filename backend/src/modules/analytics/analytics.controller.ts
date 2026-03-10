import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Booking, BookingStatus } from '../bookings/entities/booking.entity';
import { Roles } from '../../core/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Analytics')
@Controller('analytics')
@Roles(UserRole.ADMIN)
export class AnalyticsController {
  constructor(
    @InjectRepository(Booking) private bookingRepo: Repository<Booking>
  ) {}

  @Get('revenue')
  @ApiOperation({ summary: 'Get basic revenue stats' })
  async getRevenue(@Query('start') start: string, @Query('end') end: string) {
    const bookings = await this.bookingRepo.find({
      where: {
        startTime: Between(new Date(start), new Date(end)),
        status: BookingStatus.COMPLETED
      },
      relations: ['service']
    });

    const total = bookings.reduce((sum, b) => sum + Number(b.service.price), 0);
    return { totalRevenue: total, count: bookings.length };
  }
}