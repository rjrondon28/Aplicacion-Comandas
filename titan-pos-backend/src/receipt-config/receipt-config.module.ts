import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { ReceiptConfigService } from './receipt-config.service';
import { ReceiptConfigController } from './receipt-config.controller';

@Module({
    imports: [MulterModule.register({ dest: 'uploads/receipts' })],
    providers: [ReceiptConfigService],
    controllers: [ReceiptConfigController],
    exports: [ReceiptConfigService],
})
export class ReceiptConfigModule { }
