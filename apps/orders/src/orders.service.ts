import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma/prisma.service';
import { CreateOrderDto } from './order.dto';
import { OrderStatus } from '.prisma/client/orders';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async all() {
    return await this.prismaService.order.findMany();
  }

  async create(data: CreateOrderDto) {
    const order = await this.prismaService.order.create({
      data: {
        clientId: data.clientId,
        price: data.price,
        status: OrderStatus.PENDING,
      },
    });

    this.eventEmitter.emit('order.created', order);

    return order;
  }

  async confirmPayment(id: number, status: OrderStatus) {
    await this.prismaService.order.update({
      where: { id },
      data: { status },
    });
  }
}
