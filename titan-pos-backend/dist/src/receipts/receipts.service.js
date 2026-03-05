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
exports.ReceiptsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const events_gateway_1 = require("../events/events.gateway");
let ReceiptsService = class ReceiptsService {
    prisma;
    events;
    constructor(prisma, events) {
        this.prisma = prisma;
        this.events = events;
    }
    async generateReceiptNumber(storeId) {
        const count = await this.prisma.receipt.count({ where: { storeId } });
        const date = new Date();
        return `RCT-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}-${String(count + 1).padStart(6, '0')}`;
    }
    async create(dto, userId) {
        const receiptNumber = await this.generateReceiptNumber(dto.storeId);
        let subtotal = 0;
        let discountAmount = 0;
        let taxAmount = 0;
        const lineData = await Promise.all(dto.lines.map(async (line) => {
            const lineSubtotal = line.unitPrice * line.quantity;
            const lineDiscount = line.discountAmount ?? 0;
            subtotal += lineSubtotal;
            discountAmount += lineDiscount;
            const item = await this.prisma.item.findUnique({
                where: { id: line.itemId },
                include: { tax: true },
            });
            let lineTax = 0;
            if (item?.tax) {
                const taxable = lineSubtotal - lineDiscount;
                lineTax = item.tax.type === 'PERCENTAGE'
                    ? taxable * Number(item.tax.rate)
                    : Number(item.tax.rate);
            }
            taxAmount += lineTax;
            const modifierData = line.modifierIds?.length
                ? await this.prisma.modifier.findMany({ where: { id: { in: line.modifierIds } } })
                : [];
            const totalModifiers = modifierData.reduce((sum, m) => sum + Number(m.priceAdjustment), 0);
            return {
                itemId: line.itemId,
                variantId: line.variantId,
                name: item?.name ?? 'Unknown',
                quantity: line.quantity,
                unitPrice: line.unitPrice,
                discountAmount: lineDiscount,
                taxAmount: lineTax,
                lineTotal: lineSubtotal - lineDiscount + lineTax + totalModifiers,
                modifiers: {
                    create: modifierData.map((m) => ({
                        modifierId: m.id,
                        name: m.name,
                        priceAdded: m.priceAdjustment,
                    })),
                },
            };
        }));
        const total = subtotal - discountAmount + taxAmount;
        const receipt = await this.prisma.receipt.create({
            data: {
                receiptNumber,
                storeId: dto.storeId,
                userId,
                customerId: dto.customerId,
                cashSessionId: dto.cashSessionId,
                note: dto.note,
                localId: dto.localId,
                syncedAt: dto.localId ? new Date() : undefined,
                subtotal,
                discountAmount,
                taxAmount,
                total,
                lines: { create: lineData },
                payments: { create: dto.payments },
            },
            include: {
                lines: { include: { modifiers: true, item: true, variant: true } },
                payments: true,
                customer: true,
                user: { select: { id: true, name: true } },
            },
        });
        await Promise.all(dto.lines.map((line) => this.prisma.storeItem.updateMany({
            where: { storeId: dto.storeId, itemId: line.itemId, variantId: line.variantId ?? null },
            data: { stock: { decrement: line.quantity } },
        })));
        if (dto.customerId) {
            const points = Math.floor(total);
            await this.prisma.customer.update({
                where: { id: dto.customerId },
                data: {
                    loyaltyPoints: { increment: points },
                    totalSpent: { increment: total },
                    visitCount: { increment: 1 },
                },
            });
        }
        this.events.emitReceiptCreated(dto.storeId, {
            id: receipt.id,
            receiptNumber: receipt.receiptNumber,
            total: receipt.total,
            employee: receipt.user?.name ?? 'Desconocido',
            itemCount: receipt.lines.length,
            paymentType: receipt.payments?.[0]?.type ?? 'CASH',
            createdAt: receipt.createdAt,
        });
        return receipt;
    }
    findAll(storeId, from, to, limit = 50, offset = 0) {
        return this.prisma.receipt.findMany({
            where: {
                storeId,
                status: 'COMPLETED',
                ...(from || to
                    ? {
                        createdAt: {
                            ...(from && { gte: new Date(from) }),
                            ...(to && { lte: new Date(to) }),
                        },
                    }
                    : {}),
            },
            include: { lines: true, payments: true, customer: true, user: { select: { id: true, name: true } } },
            orderBy: { createdAt: 'desc' },
            take: limit,
            skip: offset,
        });
    }
    async findOne(id) {
        const r = await this.prisma.receipt.findUnique({
            where: { id },
            include: {
                lines: { include: { modifiers: true, item: true, variant: true } },
                payments: true,
                customer: true,
                user: { select: { id: true, name: true } },
            },
        });
        if (!r)
            throw new common_1.NotFoundException('Receipt not found');
        return r;
    }
    async refund(id, userId, dto) {
        const original = await this.findOne(id);
        if (original.status !== 'COMPLETED')
            throw new common_1.BadRequestException('Can only refund completed receipts');
        await this.prisma.receipt.update({ where: { id }, data: { status: 'REFUNDED' } });
        await Promise.all(original.lines.map((line) => this.prisma.storeItem.updateMany({
            where: { storeId: original.storeId, itemId: line.itemId, variantId: line.variantId ?? null },
            data: { stock: { increment: Number(line.quantity) } },
        })));
        return this.prisma.receipt.update({
            where: { id },
            data: { note: dto.reason, refundOfId: id },
        });
    }
};
exports.ReceiptsService = ReceiptsService;
exports.ReceiptsService = ReceiptsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        events_gateway_1.EventsGateway])
], ReceiptsService);
//# sourceMappingURL=receipts.service.js.map