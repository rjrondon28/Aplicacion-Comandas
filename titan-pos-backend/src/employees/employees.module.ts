import { Module } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { EmployeesService } from './employees.service';
import { EmployeesController } from './employees.controller';
import { RolesGuard } from '../auth/guards/roles.guard';

@Module({ providers: [EmployeesService, RolesGuard, Reflector], controllers: [EmployeesController] })
export class EmployeesModule { }
