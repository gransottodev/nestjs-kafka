import { Inject, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ClientKafka } from '@nestjs/microservices';
import { Payment } from '.prisma/client/payments';

export class PaymentEventListener {
  private readonly logger = new Logger(PaymentEventListener.name);

  constructor(
    @Inject('PAYMENTS_SERVICE')
    private readonly kafkaClient: ClientKafka,
  ) {}

  @OnEvent('payment.completed')
  execute(payload: Payment) {
    try {
      this.logger.debug('Payment completed event received, sending to Kafka', {
        paymentId: payload.id,
        clientId: payload.clientId,
      });

      this.kafkaClient.emit('payments', {
        ...payload,
      });
    } catch (error) {
      this.logger.error('Error processing payment completed event', error);
    }
  }
}
