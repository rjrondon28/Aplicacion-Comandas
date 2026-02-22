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
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ReportsService = class ReportsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    dateFilter(from, to) {
        if (!from && !to)
            return {};
        return {
            createdAt: {
                ...(from && { gte: new Date(from) }),
                ...(to && { lte: new Date(to) }),
            },
        };
    }
    async byItem(storeId, from, to) {
        const lines = await this.prisma.receiptLine.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
            include: { item: { select: { id: true, name: true } }, variant: { select: { id: true, name: true } } },
        });
        const map = new Map();
        for (const l of lines) {
            const key = `${l.itemId}-${l.variantId ?? ''}`;
            const label = l.variant ? `${l.item.name} (${l.variant.name})` : l.item.name;
            const existing = map.get(key) ?? { itemId: l.itemId, name: label, qty: 0, gross: 0, discount: 0, tax: 0, net: 0 };
            existing.qty += Number(l.quantity);
            existing.gross += Number(l.unitPrice) * Number(l.quantity);
            existing.discount += Number(l.discountAmount);
            existing.tax += Number(l.taxAmount);
            existing.net += Number(l.lineTotal);
            map.set(key, existing);
        }
        return [...map.values()].sort((a, b) => b.net - a.net);
    }
    async byCategory(storeId, from, to) {
        const lines = await this.prisma.receiptLine.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
            include: { item: { include: { category: { select: { id: true, name: true } } } } },
        });
        const map = new Map();
        for (const l of lines) {
            const cat = l.item.category;
            const key = cat?.id ?? 'uncategorized';
            const label = cat?.name ?? 'Uncategorized';
            const e = map.get(key) ?? { categoryId: key, name: label, qty: 0, net: 0 };
            e.qty += Number(l.quantity);
            e.net += Number(l.lineTotal);
            map.set(key, e);
        }
        return [...map.values()].sort((a, b) => b.net - a.net);
    }
    async byModifier(storeId, from, to) {
        const mods = await this.prisma.receiptLineModifier.findMany({
            where: { line: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } } },
            include: { modifier: { select: { id: true, name: true } } },
        });
        const map = new Map();
        for (const m of mods) {
            const e = map.get(m.modifierId) ?? { modifierId: m.modifierId, name: m.name, count: 0, total: 0 };
            e.count++;
            e.total += Number(m.priceAdded);
            map.set(m.modifierId, e);
        }
        return [...map.values()].sort((a, b) => b.count - a.count);
    }
    async byEmployee(storeId, from, to) {
        const receipts = await this.prisma.receipt.findMany({
            where: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) },
            include: { user: { select: { id: true, name: true } } },
        });
        const map = new Map();
        for (const r of receipts) {
            const e = map.get(r.userId) ?? { userId: r.userId, name: r.user.name, count: 0, total: 0 };
            e.count++;
            e.total += Number(r.total);
            map.set(r.userId, e);
        }
        return [...map.values()].sort((a, b) => b.total - a.total);
    }
    async byPaymentType(storeId, from, to) {
        const payments = await this.prisma.payment.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
        });
        const map = new Map();
        for (const p of payments) {
            const e = map.get(p.type) ?? { type: p.type, count: 0, total: 0 };
            e.count++;
            e.total += Number(p.amount);
            map.set(p.type, e);
        }
        return [...map.values()].sort((a, b) => b.total - a.total);
    }
    async byTax(storeId, from, to) {
        const lines = await this.prisma.receiptLine.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
            include: { item: { include: { tax: { select: { id: true, name: true, rate: true } } } } },
        });
        const map = new Map();
        for (const l of lines) {
            const tax = l.item.tax;
            if (!tax)
                continue;
            const e = map.get(tax.id) ?? { taxId: tax.id, name: tax.name, rate: Number(tax.rate), taxableAmount: 0, taxCollected: 0 };
            e.taxableAmount += Number(l.unitPrice) * Number(l.quantity) - Number(l.discountAmount);
            e.taxCollected += Number(l.taxAmount);
            map.set(tax.id, e);
        }
        return [...map.values()];
    }
    async byDiscount(storeId, from, to) {
        const receipts = await this.prisma.receipt.findMany({
            where: {
                storeId,
                status: 'COMPLETED',
                discountAmount: { gt: 0 },
                ...this.dateFilter(from, to),
            },
            select: { id: true, receiptNumber: true, total: true, discountAmount: true, createdAt: true },
            orderBy: { discountAmount: 'desc' },
        });
        const totalDiscounted = receipts.reduce((sum, r) => sum + Number(r.discountAmount), 0);
        return { receipts, totalDiscounted, count: receipts.length };
    }
    async receiptsSummary(storeId, from, to) {
        const receipts = await this.prisma.receipt.findMany({
            where: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) },
            include: { payments: true, lines: true },
            orderBy: { createdAt: 'asc' },
        });
        const subtotals = receipts.reduce((acc, r) => ({
            count: acc.count + 1,
            subtotal: acc.subtotal + Number(r.subtotal),
            discounts: acc.discounts + Number(r.discountAmount),
            taxes: acc.taxes + Number(r.taxAmount),
            total: acc.total + Number(r.total),
        }), { count: 0, subtotal: 0, discounts: 0, taxes: 0, total: 0 });
        const byDay = new Map();
        for (const r of receipts) {
            const day = r.createdAt.toISOString().slice(0, 10);
            byDay.set(day, (byDay.get(day) ?? 0) + Number(r.total));
        }
        return {
            ...subtotals,
            dailyChart: [...byDay.entries()].map(([date, total]) => ({ date, total })),
        };
    }
    async cashRegister(storeId, from, to) {
        const sessions = await this.prisma.cashSession.findMany({
            where: { storeId, ...this.dateFilter(from, to) },
            include: { user: { select: { id: true, name: true } } },
            orderBy: { openedAt: 'desc' },
        });
        return sessions.map((s) => ({
            ...s,
            difference: s.closingBalance != null
                ? Number(s.closingBalance) - Number(s.openingBalance)
                : null,
        }));
    }
    async dashboard(storeId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const [todaySales, totalItems, totalCustomers, lowStockItems] = await Promise.all([
            this.prisma.receipt.aggregate({
                where: { storeId, status: 'COMPLETED', createdAt: { gte: today } },
                _sum: { total: true },
                _count: true,
            }),
            this.prisma.item.count({ where: { isActive: true, deletedAt: null } }),
            this.prisma.customer.count({ where: { deletedAt: null } }),
            this.prisma.storeItem.findMany({
                where: {
                    storeId,
                    trackInventory: true,
                    AND: [{ lowStockAlert: { not: null } }],
                },
                include: { item: true, variant: true },
            }),
        ]);
        const filteredLowStock = lowStockItems.filter((si) => si.lowStockAlert != null && Number(si.stock) <= Number(si.lowStockAlert));
        return {
            today: {
                sales: Number(todaySales._sum.total ?? 0),
                transactions: todaySales._count,
            },
            totals: { items: totalItems, customers: totalCustomers },
            lowStockAlerts: filteredLowStock.length,
        };
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReportsService);
//# sourceMappingURL=reports.service.js.map