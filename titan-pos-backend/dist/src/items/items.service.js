"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsService = exports.UpdateStoreItemDto = exports.UpdateItemDto = exports.CreateItemDto = exports.CompositeComponentDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const mapped_types_1 = require("@nestjs/mapped-types");
class CompositeComponentDto {
    childId;
    quantity;
}
exports.CompositeComponentDto = CompositeComponentDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CompositeComponentDto.prototype, "childId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.001),
    __metadata("design:type", Number)
], CompositeComponentDto.prototype, "quantity", void 0);
class CreateItemDto {
    name;
    description;
    categoryId;
    taxId;
    discountId;
    sellUnit;
    isActive;
    isComposite;
    itemColor;
    itemShape;
    price;
    cost;
    trackInventory;
    stock;
    lowStockAlert;
    modifierGroupIds;
    components;
    storeId;
}
exports.CreateItemDto = CreateItemDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "categoryId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "taxId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "discountId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(client_1.SellUnit),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "sellUnit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateItemDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateItemDto.prototype, "isComposite", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "itemColor", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "itemShape", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateItemDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateItemDto.prototype, "cost", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateItemDto.prototype, "trackInventory", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateItemDto.prototype, "stock", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateItemDto.prototype, "lowStockAlert", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CreateItemDto.prototype, "modifierGroupIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_transformer_1.Type)(() => CompositeComponentDto),
    __metadata("design:type", Array)
], CreateItemDto.prototype, "components", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateItemDto.prototype, "storeId", void 0);
class UpdateItemDto extends (0, mapped_types_1.PartialType)(CreateItemDto) {
}
exports.UpdateItemDto = UpdateItemDto;
class UpdateStoreItemDto {
    price;
    cost;
    stock;
    lowStockAlert;
    trackInventory;
}
exports.UpdateStoreItemDto = UpdateStoreItemDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateStoreItemDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateStoreItemDto.prototype, "cost", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateStoreItemDto.prototype, "stock", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateStoreItemDto.prototype, "lowStockAlert", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateStoreItemDto.prototype, "trackInventory", void 0);
let ItemsService = class ItemsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const { variants, modifierGroupIds, components, price = 0, cost = 0, stock = 0, lowStockAlert, trackInventory = true, ...rest } = dto;
        const item = await this.prisma.item.create({
            data: {
                ...rest,
                variants: {
                    create: [{ name: 'Default', price, cost }],
                },
                modifiers: modifierGroupIds?.length
                    ? { create: modifierGroupIds.map((gId) => ({ groupId: gId })) }
                    : undefined,
            },
            include: {
                variants: true,
                modifiers: { include: { group: { include: { modifiers: true } } } },
                category: true,
                tax: true,
            },
        });
        if (rest.isComposite && components?.length) {
            await this.prisma.compositeItem.createMany({
                data: components.map((c) => ({
                    parentId: item.id,
                    childId: c.childId,
                    quantity: c.quantity,
                })),
                skipDuplicates: true,
            });
        }
        return { ...item, components: components ?? [] };
    }
    findAll(categoryId, includeInactive = false) {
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
    async findOne(id) {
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
        if (!item)
            throw new common_1.NotFoundException('Item not found');
        return item;
    }
    async update(id, dto) {
        await this.findOne(id);
        const { modifierGroupIds, components, price, cost, stock, lowStockAlert, trackInventory, storeId, ...rest } = dto;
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
        if ((price !== undefined || cost !== undefined) && item.variants[0]) {
            await this.prisma.itemVariant.update({
                where: { id: item.variants[0].id },
                data: {
                    ...(price !== undefined && { price }),
                    ...(cost !== undefined && { cost }),
                },
            });
        }
        if (storeId && (stock !== undefined || lowStockAlert !== undefined || trackInventory !== undefined)) {
            const variantId = item.variants[0]?.id ?? null;
            await this.prisma.storeItem.upsert({
                where: {
                    storeId_itemId_variantId: {
                        storeId, itemId: id, variantId: variantId,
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
        if (Array.isArray(modifierGroupIds)) {
            await this.prisma.itemModifierGroup.deleteMany({ where: { itemId: id } });
            if (modifierGroupIds.length) {
                await this.prisma.itemModifierGroup.createMany({
                    data: modifierGroupIds.map((gId) => ({ itemId: id, groupId: gId })),
                    skipDuplicates: true,
                });
            }
        }
        if (Array.isArray(components)) {
            await this.prisma.compositeItem.deleteMany({ where: { parentId: id } });
            if (components.length) {
                await this.prisma.compositeItem.createMany({
                    data: components.map((c) => ({
                        parentId: id, childId: c.childId, quantity: c.quantity,
                    })),
                    skipDuplicates: true,
                });
            }
        }
        return item;
    }
    async updateImage(id, imageUrl) {
        await this.findOne(id);
        return this.prisma.item.update({ where: { id }, data: { imageUrl } });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.item.update({ where: { id }, data: { deletedAt: new Date() } });
    }
    async updateStoreItem(storeId, itemId, variantId, dto) {
        return this.prisma.storeItem.upsert({
            where: { storeId_itemId_variantId: { storeId, itemId, variantId: variantId ?? null } },
            update: dto,
            create: { storeId, itemId, variantId, ...dto },
        });
    }
    getStoreItems(storeId) {
        return this.prisma.storeItem.findMany({
            where: { storeId },
            include: {
                item: { include: { category: true, tax: true } },
                variant: true,
            },
        });
    }
    getStoreItemByItemAndStore(itemId, storeId) {
        return this.prisma.storeItem.findFirst({
            where: { itemId, storeId },
        });
    }
    async getCompositePrice(parentId) {
        const components = await this.prisma.compositeItem.findMany({
            where: { parentId },
            include: { child: { include: { variants: true } } },
        });
        return components.reduce((total, c) => {
            const unitPrice = Number(c.child.variants[0]?.price ?? 0);
            return total + unitPrice * Number(c.quantity);
        }, 0);
    }
};
exports.ItemsService = ItemsService;
exports.ItemsService = ItemsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ItemsService);
//# sourceMappingURL=items.service.js.map