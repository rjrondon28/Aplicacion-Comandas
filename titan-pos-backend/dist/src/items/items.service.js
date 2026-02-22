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
exports.ItemsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ItemsService = class ItemsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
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
    findAll(categoryId) {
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
    async findOne(id) {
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
        if (!item)
            throw new common_1.NotFoundException('Item not found');
        return item;
    }
    async update(id, dto) {
        await this.findOne(id);
        const { variants, modifierGroupIds, ...rest } = dto;
        return this.prisma.item.update({ where: { id }, data: rest, include: { variants: true } });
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
                item: { include: { category: true } },
                variant: true,
            },
        });
    }
};
exports.ItemsService = ItemsService;
exports.ItemsService = ItemsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ItemsService);
//# sourceMappingURL=items.service.js.map