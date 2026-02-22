import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateItemDto, UpdateItemDto, UpdateStoreItemDto } from './dto/item.dto';

@Injectable()
export class ItemsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateItemDto) {
        const { variants, modifierGroupIds, ...rest } = dto;
        return this.prisma.item.create({
            data: {
                ...rest,
                variants: { create: variants },
                modifiers: modifierGroupIds
                    ? { create: modifierGroupIds.map((gId) => ({ groupId: gId })) }
                    : undefined,
            },
            include: { variants: true, modifiers: { include: { group: { include: { modifiers: true } } } }, category: true },
        });
    }

    findAll(categoryId?: string) {
        return this.prisma.item.findMany({
            where: { isActive: true, deletedAt: null, ...(categoryId && { categoryId }) },
            include: {
                variants: { where: { deletedAt: null } },
                category: true,
                modifiers: { include: { group: { include: { modifiers: true } } } },
            },
            orderBy: { name: 'asc' },
        });
    }

    async findOne(id: string) {
        const item = await this.prisma.item.findFirst({
            where: { id, deletedAt: null },
            include: {
                variants: { where: { deletedAt: null } },
                category: true,
                tax: true,
                storeItems: true,
                modifiers: { include: { group: { include: { modifiers: true } } } },
            },
        });
        if (!item) throw new NotFoundException('Item not found');
        return item;
    }

    async update(id: string, dto: UpdateItemDto) {
        await this.findOne(id);
        const { variants, modifierGroupIds, ...rest } = dto;
        return this.prisma.item.update({ where: { id }, data: rest, include: { variants: true } });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.item.update({ where: { id }, data: { deletedAt: new Date() } });
    }

    async updateStoreItem(storeId: string, itemId: string, variantId: string | undefined, dto: UpdateStoreItemDto) {
        return this.prisma.storeItem.upsert({
            where: { storeId_itemId_variantId: { storeId, itemId, variantId: variantId ?? null } as any },
            update: dto,
            create: { storeId, itemId, variantId, ...dto },
        });
    }

    getStoreItems(storeId: string) {
        return this.prisma.storeItem.findMany({
            where: { storeId },
            include: {
                item: { include: { category: true } },
                variant: true,
            },
        });
    }
}
