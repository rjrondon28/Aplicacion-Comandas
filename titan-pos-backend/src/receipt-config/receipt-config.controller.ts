import { Controller, Get, Patch, Body, Param, UseGuards, UseInterceptors, Req } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { ReceiptConfigService, UpdateReceiptConfigDto } from './receipt-config.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

const logoStorage = diskStorage({
    destination: join(process.cwd(), 'uploads', 'receipts'),
    filename: (_, file, cb) => cb(null, `logo-${Date.now()}${extname(file.originalname)}`),
});

@ApiTags('Receipt Config')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('receipt-config')
export class ReceiptConfigController {
    constructor(private service: ReceiptConfigService) { }

    @Get(':storeId')
    get(@Param('storeId') storeId: string) {
        return this.service.getOrCreate(storeId);
    }

    @Patch(':storeId')
    update(@Param('storeId') storeId: string, @Body() dto: UpdateReceiptConfigDto) {
        return this.service.update(storeId, dto);
    }

    @Patch(':storeId/logo')
    @UseInterceptors(FileInterceptor('file', { storage: logoStorage }))
    uploadLogo(@Param('storeId') storeId: string, @Req() req: any) {
        const logoUrl = `/uploads/receipts/${req.file.filename}`;
        return this.service.updateLogo(storeId, logoUrl);
    }
}
