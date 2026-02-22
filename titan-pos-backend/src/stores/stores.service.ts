import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export class CreateStoreDto {
    name: string;
    address?: string;
    phone?: string;
    email?: string;
    taxNumber?: string;
    currency?: string;
    timezone?: string;
    logoUrl?: string;
    receiptNote?: string;
}

@Injectable()
export class StoresService {
    constructor(private prisma: PrismaService) { }

    create(dto: CreateStoreDto) {
        return this.prisma.store.create({ data: dto });
    }

    findAll() {
        return this.prisma.store.findMany({
            where: { isActive: true },
            include: { _count: { select: { employees: true } } },
        });
    }

    async findOne(id: string) {
        const store = await this.prisma.store.findFirst({
            where: { id, isActive: true },
            include: { taxes: true, printers: true },
        });
        if (!store) throw new NotFoundException('Store not found');
        return store;
    }

    async update(id: string, dto: Partial<CreateStoreDto>) {
        await this.findOne(id);
        return this.prisma.store.update({ where: { id }, data: dto });
    }

    async addEmployee(storeId: string, userId: string, pin?: string) {
        return this.prisma.storeEmployee.upsert({
            where: { storeId_userId: { storeId, userId } },
            update: { pin },
            create: { storeId, userId, pin },
        });
    }
}
