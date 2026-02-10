import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessagesController } from './messages.controller';
import { HealthController } from './health.controller';
import { MessagesService } from './messages.service';
import { Message } from './message.entity';
import { Attachment } from '../attachment/attachment.entity';
import { BrokerModule } from 'src/broker/rabbitmq.module';



@Module({
  imports: [
    TypeOrmModule.forFeature([Message]),
    BrokerModule, 
  ],
  providers: [MessagesService],
  controllers: [MessagesController, HealthController],
})

export class MessagesModule {}
