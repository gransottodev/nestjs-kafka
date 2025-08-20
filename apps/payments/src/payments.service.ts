import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma/prisma.service';
import { PaymentDto } from './payment.dto';
import { PaymentStatus } from '.prisma/client/payments';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async all() {
    return await this.prismaService.payment.findMany();
  }

  async payment(data: PaymentDto) {
    const payment = await this.prismaService.payment.create({
      data: {
        amount: data.amount,
        orderId: data.orderId,
        clientId: data.clientId,
        status: PaymentStatus.APPROVED,
      },
    });

    this.eventEmitter.emit('payment.completed', payment);

    return payment;
  }
}
