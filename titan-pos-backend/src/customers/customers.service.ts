import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export class CreateCustomerDto {
    name: string;
    email?: string;
    phone?: string;
    notes?: string;
}

@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) { }

    create(dto: CreateCustomerDto) {
        return this.prisma.customer.create({ data: dto });
    }

    findAll(search?: string) {
        return this.prisma.customer.findMany({
            where: {
                deletedAt: null,
                ...(search && {
                    OR: [
                        { name: { contains: search, mode: 'insensitive' } },
                        { email: { contains: search, mode: 'insensitive' } },
                        { phone: { contains: search } },
                    ],
                }),
            },
            orderBy: { name: 'asc' },
        });
    }

    async findOne(id: string) {
        const c = await this.prisma.customer.findFirst({
            where: { id, deletedAt: null },
            include: {
                receipts: {
                    take: 20,
                    orderBy: { createdAt: 'desc' },
                    include: { lines: true, payments: true },
                },
            },
        });
        if (!c) throw new NotFoundException('Customer not found');
        return c;
    }

    async update(id: string, dto: Partial<CreateCustomerDto>) {
        await this.findOne(id);
        return this.prisma.customer.update({ where: { id }, data: dto });
    }

    async addPoints(id: string, points: number) {
        return this.prisma.customer.update({
            where: { id },
            data: { loyaltyPoints: { increment: points } },
        });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.customer.update({ where: { id }, data: { deletedAt: new Date() } });
    }
}
