import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { TaxesService, CreateTaxDto } from './taxes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Taxes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('taxes')
export class TaxesController {
    constructor(private service: TaxesService) { }
    @Post() create(@Body() dto: CreateTaxDto) { return this.service.create(dto); }
    @Get('store/:storeId') findByStore(@Param('storeId') storeId: string) { return this.service.findByStore(storeId); }
    @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
