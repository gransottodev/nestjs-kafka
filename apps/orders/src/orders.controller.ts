import { Body, Controller, Get, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './order.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PaymentStatus } from '.prisma/client/payments';
import { OrderStatus } from '.prisma/client/orders';

@Controller('/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async all() {
    return await this.ordersService.all();
  }

  @Post()
  async create(@Body() createOrderDto: CreateOrderDto) {
    return await this.ordersService.create(createOrderDto);
  }

  @MessagePattern('payments')
  async confirmPayment(
    @Payload() { orderId, status }: { orderId: number; status: PaymentStatus },
  ) {
    return await this.ordersService.confirmPayment(
      orderId,
      status === PaymentStatus.APPROVED
        ? OrderStatus.PAYED
        : OrderStatus.CANCELLED,
    );
  }
}
