import { Controller, Get, Post, Patch, Param, Delete, Body, UseGuards } from '@nestjs/common';
import { EmployeesService, CreateEmployeeDto, UpdateRoleDto } from './employees.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/guards/roles.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsString, Matches } from 'class-validator';
import { UserRole } from '@prisma/client';

class UpdatePinDto {
    @IsString()
    storeId: string;

    @IsString()
    @Matches(/^\d{4}$/, { message: 'PIN debe ser 4 dígitos' })
    pin: string;
}

@ApiTags('Employees')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('employees')
export class EmployeesController {
    constructor(private service: EmployeesService) { }

    /** Lista empleados — todos los roles autenticados */
    @Get()
    findAll() { return this.service.findAll(); }

    /** Ver un empleado — todos los roles */
    @Get(':id')
    findOne(@Param('id') id: string) { return this.service.findOne(id); }

    /** Crear empleado — solo OWNER o ADMIN */
    @Roles(UserRole.OWNER, UserRole.ADMIN)
    @Post()
    create(@Body() dto: CreateEmployeeDto) { return this.service.create(dto); }

    /** Cambiar rol — solo OWNER */
    @Roles(UserRole.OWNER)
    @Patch(':id/role')
    updateRole(@Param('id') id: string, @Body() dto: UpdateRoleDto) {
        return this.service.updateRole(id, dto.role);
    }

    /** Cambiar PIN — solo OWNER o ADMIN */
    @Roles(UserRole.OWNER, UserRole.ADMIN)
    @Patch(':id/pin')
    updatePin(@Param('id') id: string, @Body() dto: UpdatePinDto) {
        return this.service.updatePin(id, dto.storeId, dto.pin);
    }

    /** Desactivar empleado — solo OWNER */
    @Roles(UserRole.OWNER)
    @Delete(':id')
    deactivate(@Param('id') id: string) { return this.service.deactivate(id); }

    // ── Clock — cualquier empleado puede ficharse ──────────────
    @Post(':id/clock-in')
    clockIn(@Param('id') id: string) { return this.service.clockIn(id); }

    @Post(':id/clock-out')
    clockOut(@Param('id') id: string) { return this.service.clockOut(id); }

    @Get(':id/clock-history')
    getClockHistory(@Param('id') id: string) { return this.service.getClockHistory(id); }
}
