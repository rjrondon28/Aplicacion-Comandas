import { Controller, Get, Post, Body, Param, Patch, UseGuards } from '@nestjs/common';
import { StoresService, CreateStoreDto } from './stores.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Stores')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('stores')
export class StoresController {
    constructor(private service: StoresService) { }
    @Post() create(@Body() dto: CreateStoreDto) { return this.service.create(dto); }
    @Get() findAll() { return this.service.findAll(); }
    @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
    @Patch(':id') update(@Param('id') id: string, @Body() dto: Partial<CreateStoreDto>) { return this.service.update(id, dto); }
    @Post(':storeId/employees/:userId')
    addEmployee(@Param('storeId') s: string, @Param('userId') u: string, @Body('pin') pin?: string) {
        return this.service.addEmployee(s, u, pin);
    }
}
