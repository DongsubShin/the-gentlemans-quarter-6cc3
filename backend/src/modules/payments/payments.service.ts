import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus } from './entities/payment.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment) private repo: Repository<Payment>
  ) {}

  async createPayment(bookingId: string, amount: number) {
    const payment = this.repo.create({
      bookingId,
      amount,
      status: PaymentStatus.PENDING
    });
    return this.repo.save(payment);
  }

  async processWebhook(stripeId: string, status: PaymentStatus) {
    const payment = await this.repo.findOneBy({ stripeId });
    if (payment) {
      payment.status = status;
      await this.repo.save(payment);
    }
  }
}