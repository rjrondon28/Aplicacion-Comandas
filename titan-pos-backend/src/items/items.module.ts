import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { ItemsService } from './items.service';
import { ItemsController } from './items.controller';

@Module({
    imports: [MulterModule.register({ dest: 'uploads/items' })],
    providers: [ItemsService],
    controllers: [ItemsController],
    exports: [ItemsService],
})
export class ItemsModule { }
