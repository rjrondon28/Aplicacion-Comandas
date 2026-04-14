import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SellUnit } from '@prisma/client';
import {
    IsString, IsOptional, IsBoolean, IsNumber, IsArray, IsEnum,
    IsUUID, Min, IsHexColor,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PartialType } from '@nestjs/mapped-types';

// ── DTOs ────────────────────────────────────────────────────────────────────

export class CompositeComponentDto {
    @IsUUID() childId: string;
    @IsNumber() @Min(0.001) quantity: number;
}

export class CreateItemDto {
    @IsString() name: string;
    @IsOptional() @IsString() description?: string;
    @IsOptional() @IsString() categoryId?: string;
    @IsOptional() @IsString() taxId?: string;
    @IsOptional() @IsString() discountId?: string;
    @IsEnum(SellUnit) @IsOptional() sellUnit?: SellUnit;
    @IsOptional() @IsBoolean() isActive?: boolean;
    @IsOptional() @IsBoolean() isComposite?: boolean;
    // Representación visual
    @IsOptional() @IsString() itemColor?: string;
    @IsOptional() @IsString() itemShape?: string;
    // Precio/costo (variant por defecto)
    @IsOptional() @IsNumber() price?: number;
    @IsOptional() @IsNumber() cost?: number;
    // Inventario
    @IsOptional() @IsBoolean() trackInventory?: boolean;
    @IsOptional() @IsNumber() stock?: number;
    @IsOptional() @IsNumber() lowStockAlert?: number;
    // Relaciones
    @IsOptional() @IsArray() modifierGroupIds?: string[];
    @IsOptional() @IsArray() @Type(() => CompositeComponentDto) components?: CompositeComponentDto[];
    // storeId — necesario para upsert de StoreItem con stock al guardar desde el webadmin
    @IsOptional() @IsString() storeId?: string;
}

export class UpdateItemDto extends PartialType(CreateItemDto) { }

export class UpdateStoreItemDto {
    @IsOptional() @IsNumber() price?: number;
    @IsOptional() @IsNumber() cost?: number;
    @IsOptional() @IsNumber() stock?: number;
    @IsOptional() @IsNumber() lowStockAlert?: number;
    @IsOptional() @IsBoolean() trackInventory?: boolean;
}

// ── Service ──────────────────────────────────────────────────────────────────

@Injectable()
export class ItemsService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateItemDto) {
        const {
            variants, modifierGroupIds, components,
            price = 0, cost = 0, stock = 0, lowStockAlert, trackInventory = true,
            ...rest
        } = dto as any;

        const item = await this.prisma.item.create({
            data: {
                ...rest,
                // Variante por defecto (precio único)
                variants: {
                    create: [{ name: 'Default', price, cost }],
                },
                modifiers: modifierGroupIds?.length
                    ? { create: modifierGroupIds.map((gId: string) => ({ groupId: gId })) }
                    : undefined,
            },
            include: {
                variants: true,
                modifiers: { include: { group: { include: { modifiers: true } } } },
                category: true,
                tax: true,
            },
        });

        // Artículo compuesto: crear registros CompositeItem
        if (rest.isComposite && components?.length) {
            await this.prisma.compositeItem.createMany({
                data: components.map((c: CompositeComponentDto) => ({
                    parentId: item.id,
                    childId: c.childId,
                    quantity: c.quantity,
                })),
                skipDuplicates: true,
            });
        }

        return { ...item, components: components ?? [] };
    }

    findAll(categoryId?: string, includeInactive = false) {
        return this.prisma.item.findMany({
            where: {
                deletedAt: null,
                ...(includeInactive ? {} : { isActive: true }),
                ...(categoryId && { categoryId }),
            },
            include: {
                variants: { where: { deletedAt: null } },
                category: true,
                tax: true,
                modifiers: { include: { group: { include: { modifiers: true } } } },
                compositeOf: { include: { child: { include: { variants: true } } } },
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
                compositeOf: { include: { child: { include: { variants: true } } } },
            },
        });
        if (!item) throw new NotFoundException('Item not found');
        return item;
    }

    async update(id: string, dto: UpdateItemDto & { storeId?: string }) {
        await this.findOne(id);
        const {
            modifierGroupIds, components,
            price, cost, stock, lowStockAlert, trackInventory,
            storeId,  // opcional: para upsert de StoreItem
            ...rest
        } = dto as any;

        const item = await this.prisma.item.update({
            where: { id },
            data: rest,
            include: {
                variants: true,
                category: true,
                tax: true,
                modifiers: { include: { group: true } },
                compositeOf: { include: { child: true } },
            },
        });

        // Actualizar precio/costo de la variante por defecto
        if ((price !== undefined || cost !== undefined) && item.variants[0]) {
            await this.prisma.itemVariant.update({
                where: { id: item.variants[0].id },
                data: {
                    ...(price !== undefined && { price }),
                    ...(cost !== undefined && { cost }),
                },
            });
        }

        // Persistir stock/lowStockAlert/trackInventory en StoreItem
        if (storeId && (stock !== undefined || lowStockAlert !== undefined || trackInventory !== undefined)) {
            const variantId = item.variants[0]?.id ?? null;
            await this.prisma.storeItem.upsert({
                where: {
                    storeId_itemId_variantId: {
                        storeId, itemId: id, variantId: variantId as any,
                    },
                },
                update: {
                    ...(stock !== undefined && { stock }),
                    ...(lowStockAlert !== undefined && { lowStockAlert }),
                    ...(trackInventory !== undefined && { trackInventory }),
                    ...(price !== undefined && { price }),
                    ...(cost !== undefined && { cost }),
                },
                create: {
                    storeId, itemId: id, variantId,
                    stock: stock ?? 0,
                    lowStockAlert: lowStockAlert ?? null,
                    trackInventory: trackInventory ?? true,
                    price: price ?? 0,
                    cost: cost ?? 0,
                },
            });
        }

        // Actualizar grupos de modificadores
        if (Array.isArray(modifierGroupIds)) {
            await this.prisma.itemModifierGroup.deleteMany({ where: { itemId: id } });
            if (modifierGroupIds.length) {
                await this.prisma.itemModifierGroup.createMany({
                    data: modifierGroupIds.map((gId: string) => ({ itemId: id, groupId: gId })),
                    skipDuplicates: true,
                });
            }
        }

        // Actualizar componentes si es compuesto
        if (Array.isArray(components)) {
            await this.prisma.compositeItem.deleteMany({ where: { parentId: id } });
            if (components.length) {
                await this.prisma.compositeItem.createMany({
                    data: components.map((c: CompositeComponentDto) => ({
                        parentId: id, childId: c.childId, quantity: c.quantity,
                    })),
                    skipDuplicates: true,
                });
            }
        }

        return item;
    }

    async updateImage(id: string, imageUrl: string) {
        await this.findOne(id);
        return this.prisma.item.update({ where: { id }, data: { imageUrl } });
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
                item: { include: { category: true, tax: true } },
                variant: true,
            },
        });
    }

    getStoreItemByItemAndStore(itemId: string, storeId: string) {
        return this.prisma.storeItem.findFirst({
            where: { itemId, storeId },
        });
    }

    // Calcular precio automático del artículo compuesto
    async getCompositePrice(parentId: string): Promise<number> {
        const components = await this.prisma.compositeItem.findMany({
            where: { parentId },
            include: { child: { include: { variants: true } } },
        });
        return components.reduce((total, c) => {
            const unitPrice = Number(c.child.variants[0]?.price ?? 0);
            return total + unitPrice * Number(c.quantity);
        }, 0);
    }
}
