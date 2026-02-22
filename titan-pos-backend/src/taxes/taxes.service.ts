// Taxes Module
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export class CreateTaxDto {
    name: string;
    storeId: string;
    rate: number;
    type?: 'PERCENTAGE' | 'FIXED';
    isInclusive?: boolean;
}

@Injectable()
export class TaxesService {
    constructor(private prisma: PrismaService) { }

    create(dto: CreateTaxDto) {
        return this.prisma.tax.create({ data: { ...dto, rate: dto.rate } });
    }

    findByStore(storeId: string) {
        return this.prisma.tax.findMany({ where: { storeId, isActive: true } });
    }

    async remove(id: string) {
        const tax = await this.prisma.tax.findUnique({ where: { id } });
        if (!tax) throw new NotFoundException('Tax not found');
        return this.prisma.tax.update({ where: { id }, data: { isActive: false } });
    }
}
