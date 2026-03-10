import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsDateString, IsEnum } from 'class-validator';
import { BookingStatus } from '../entities/booking.entity';

export class CreateBookingDto {
  @ApiProperty() @IsUUID() barberId: string;
  @ApiProperty() @IsUUID() clientId: string;
  @ApiProperty() @IsUUID() serviceId: string;
  @ApiProperty() @IsDateString() startTime: string;
}