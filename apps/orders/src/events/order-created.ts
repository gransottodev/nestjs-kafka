import { Inject, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ClientKafka } from '@nestjs/microservices';
import { Order } from '.prisma/client/orders';

export class OrderCreatedEventListener {
  private readonly logger = new Logger(OrderCreatedEventListener.name);

  constructor(
    @Inject('ORDERS_SERVICE')
    private readonly kafkaClient: ClientKafka,
  ) {}

  @OnEvent('order.created')
  execute(payload: Order) {
    try {
      this.logger.debug('Order created event received, sending to Kafka', {
        orderId: payload.id,
        clientId: payload.clientId,
      });

      this.kafkaClient.emit('orders', {
        ...payload,
      });
    } catch (error) {
      this.logger.error('Error processing order created event', error);
    }
  }
}
