import { Controller, Get } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  async all() {
    return await this.paymentsService.all();
  }

  @MessagePattern('orders')
  async payment(
    @Payload() message: { id: number; price: number; clientId: number },
  ) {
    await this.paymentsService.payment({
      orderId: message.id,
      amount: message.price,
      clientId: message.clientId,
    });
  }
}
