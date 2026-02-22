import { Controller, Get, Post, Body, Param, Patch, Delete, Query, UseGuards } from '@nestjs/common';
import { CustomersService, CreateCustomerDto } from './customers.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Customers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('customers')
export class CustomersController {
    constructor(private service: CustomersService) { }
    @Post() create(@Body() dto: CreateCustomerDto) { return this.service.create(dto); }
    @Get() findAll(@Query('search') search?: string) { return this.service.findAll(search); }
    @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
    @Patch(':id') update(@Param('id') id: string, @Body() dto: Partial<CreateCustomerDto>) { return this.service.update(id, dto); }
    @Patch(':id/points') addPoints(@Param('id') id: string, @Body('points') pts: number) { return this.service.addPoints(id, pts); }
    @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
