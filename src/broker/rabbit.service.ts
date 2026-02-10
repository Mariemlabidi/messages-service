import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class BrokerService {
  constructor(
    @Inject('BROKER_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  async sendNotification(payload: any) {
    this.client.emit('notification.created', payload);
  }
}
