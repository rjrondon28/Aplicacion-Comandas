import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserRole } from '@prisma/client';
import * as argon2 from 'argon2';

// ── DTOs ────────────────────────────────────────────────────────────────────

export class CreateEmployeeDto {
    name: string;
    email: string;
    password: string;
    pin: string;
    storeId: string;
    role?: UserRole;
}

export class UpdateRoleDto {
    role: UserRole;
}

// ── Service ──────────────────────────────────────────────────────────────────

@Injectable()
export class EmployeesService {
    constructor(private prisma: PrismaService) { }

    /** Lista todos los empleados activos con sus tiendas */
    findAll() {
        return this.prisma.user.findMany({
            where: { isActive: true },
            select: {
                id: true, name: true, email: true, role: true, createdAt: true,
                stores: {
                    include: { store: { select: { id: true, name: true } } },
                    select: { pin: true, storeId: true, store: true },
                },
            },
        });
    }

    /** Obtiene un empleado por ID */
    async findOne(id: string) {
        const emp = await this.prisma.user.findUnique({
            where: { id },
            include: { stores: { include: { store: true } } },
        });
        if (!emp) throw new NotFoundException('Empleado no encontrado');
        return emp;
    }

    /** Crea un nuevo empleado y lo asocia a la tienda */
    async create(dto: CreateEmployeeDto) {
        const hash = await argon2.hash(dto.password);
        return this.prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    passwordHash: hash,
                    role: dto.role ?? UserRole.CASHIER,
                    isActive: true,
                },
            });
            await tx.storeEmployee.create({
                data: { userId: user.id, storeId: dto.storeId, pin: dto.pin },
            });
            return user;
        });
    }

    /** Actualiza el rol de un empleado */
    async updateRole(id: string, role: UserRole) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user) throw new NotFoundException('Empleado no encontrado');
        return this.prisma.user.update({ where: { id }, data: { role } });
    }

    /** Cambia el PIN de acceso rápido de un empleado en una tienda */
    async updatePin(userId: string, storeId: string, newPin: string) {
        const emp = await this.prisma.storeEmployee.findFirst({
            where: { userId, storeId },
        });
        if (!emp) throw new NotFoundException('Empleado no encontrado en esta tienda');
        return this.prisma.storeEmployee.update({
            where: { id: emp.id },
            data: { pin: newPin },
        });
    }

    /** Desactiva (soft delete) un empleado */
    async deactivate(id: string) {
        return this.prisma.user.update({ where: { id }, data: { isActive: false } });
    }

    // ── Clock ────────────────────────────────────────────────────────────────

    async clockIn(userId: string) {
        return this.prisma.clockEntry.create({ data: { userId } });
    }

    async clockOut(userId: string) {
        const open = await this.prisma.clockEntry.findFirst({
            where: { userId, clockOut: null },
            orderBy: { clockIn: 'desc' },
        });
        if (!open) return null;
        return this.prisma.clockEntry.update({
            where: { id: open.id },
            data: { clockOut: new Date() },
        });
    }

    getClockHistory(userId: string) {
        return this.prisma.clockEntry.findMany({
            where: { userId },
            orderBy: { clockIn: 'desc' },
            take: 30,
        });
    }
}
