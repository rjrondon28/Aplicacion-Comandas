import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export class CreateEmployeeDto {
    email: string;
    name: string;
    password: string;
    role?: 'CASHIER' | 'ADMIN';
}

@Injectable()
export class EmployeesService {
    constructor(private prisma: PrismaService) { }

    findAll() {
        return this.prisma.user.findMany({
            where: { isActive: true },
            select: { id: true, name: true, email: true, role: true, createdAt: true, stores: { include: { store: true } } },
        });
    }

    async clockIn(userId: string) {
        return this.prisma.clockEntry.create({ data: { userId } });
    }

    async clockOut(userId: string) {
        const open = await this.prisma.clockEntry.findFirst({
            where: { userId, clockOut: null },
            orderBy: { clockIn: 'desc' },
        });
        if (!open) return null;
        return this.prisma.clockEntry.update({ where: { id: open.id }, data: { clockOut: new Date() } });
    }

    getClockHistory(userId: string) {
        return this.prisma.clockEntry.findMany({
            where: { userId },
            orderBy: { clockIn: 'desc' },
            take: 30,
        });
    }

    async deactivate(id: string) {
        return this.prisma.user.update({ where: { id }, data: { isActive: false } });
    }
}
