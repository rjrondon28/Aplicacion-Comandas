import { Module } from '@nestjs/common';
import { ReceiptsService } from './receipts.service';
import { ReceiptsController } from './receipts.controller';
import { EventsGateway } from '../events/events.gateway';

@Module({ providers: [ReceiptsService, EventsGateway], controllers: [ReceiptsController], exports: [ReceiptsService] })
export class ReceiptsModule { }
