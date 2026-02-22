import { Controller, Get, Post, Body, Param, Query, Req, UseGuards } from '@nestjs/common';
import { ReceiptsService } from './receipts.service';
import { CreateReceiptDto, RefundReceiptDto } from './dto/receipt.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiQuery } from '@nestjs/swagger';

@ApiTags('Receipts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('receipts')
export class ReceiptsController {
    constructor(private service: ReceiptsService) { }

    @Post()
    create(@Body() dto: CreateReceiptDto, @Req() req: any) {
        return this.service.create(dto, req.user.sub);
    }

    @Get()
    @ApiQuery({ name: 'storeId', required: true })
    @ApiQuery({ name: 'from', required: false })
    @ApiQuery({ name: 'to', required: false })
    @ApiQuery({ name: 'limit', required: false })
    @ApiQuery({ name: 'offset', required: false })
    findAll(
        @Query('storeId') storeId: string,
        @Query('from') from?: string,
        @Query('to') to?: string,
        @Query('limit') limit?: number,
        @Query('offset') offset?: number,
    ) {
        return this.service.findAll(storeId, from, to, limit, offset);
    }

    @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }

    @Post(':id/refund')
    refund(@Param('id') id: string, @Body() dto: RefundReceiptDto, @Req() req: any) {
        return this.service.refund(id, req.user.sub, dto);
    }
}
