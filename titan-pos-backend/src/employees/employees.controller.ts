import { Controller, Get, Post, Param, Delete, UseGuards } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Employees')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('employees')
export class EmployeesController {
    constructor(private service: EmployeesService) { }
    @Get() findAll() { return this.service.findAll(); }
    @Post(':id/clock-in') clockIn(@Param('id') id: string) { return this.service.clockIn(id); }
    @Post(':id/clock-out') clockOut(@Param('id') id: string) { return this.service.clockOut(id); }
    @Get(':id/clock-history') getClockHistory(@Param('id') id: string) { return this.service.getClockHistory(id); }
    @Delete(':id') deactivate(@Param('id') id: string) { return this.service.deactivate(id); }
}
