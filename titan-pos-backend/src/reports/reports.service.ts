import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    private dateFilter(from?: string, to?: string) {
        if (!from && !to) return {};
        return {
            createdAt: {
                ...(from && { gte: new Date(from) }),
                ...(to && { lte: new Date(to) }),
            },
        };
    }

    // 1. Report by Item
    async byItem(storeId: string, from?: string, to?: string) {
        const lines = await this.prisma.receiptLine.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
            include: { item: { select: { id: true, name: true } }, variant: { select: { id: true, name: true } } },
        });

        const map = new Map<string, { itemId: string; name: string; qty: number; gross: number; discount: number; tax: number; net: number }>();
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

    // 2. Report by Category
    async byCategory(storeId: string, from?: string, to?: string) {
        const lines = await this.prisma.receiptLine.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
            include: { item: { include: { category: { select: { id: true, name: true } } } } },
        });

        const map = new Map<string, { categoryId: string; name: string; qty: number; net: number }>();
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

    // 3. Report by Modifier
    async byModifier(storeId: string, from?: string, to?: string) {
        const mods = await this.prisma.receiptLineModifier.findMany({
            where: { line: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } } },
            include: { modifier: { select: { id: true, name: true } } },
        });

        const map = new Map<string, { modifierId: string; name: string; count: number; total: number }>();
        for (const m of mods) {
            const e = map.get(m.modifierId) ?? { modifierId: m.modifierId, name: m.name, count: 0, total: 0 };
            e.count++;
            e.total += Number(m.priceAdded);
            map.set(m.modifierId, e);
        }
        return [...map.values()].sort((a, b) => b.count - a.count);
    }

    // 4. Report by Employee
    async byEmployee(storeId: string, from?: string, to?: string) {
        const receipts = await this.prisma.receipt.findMany({
            where: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) },
            include: { user: { select: { id: true, name: true } } },
        });

        const map = new Map<string, { userId: string; name: string; count: number; total: number }>();
        for (const r of receipts) {
            const e = map.get(r.userId) ?? { userId: r.userId, name: r.user.name, count: 0, total: 0 };
            e.count++;
            e.total += Number(r.total);
            map.set(r.userId, e);
        }
        return [...map.values()].sort((a, b) => b.total - a.total);
    }

    // 5. Report by Payment Type
    async byPaymentType(storeId: string, from?: string, to?: string) {
        const payments = await this.prisma.payment.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
        });

        const map = new Map<string, { type: string; count: number; total: number }>();
        for (const p of payments) {
            const e = map.get(p.type) ?? { type: p.type, count: 0, total: 0 };
            e.count++;
            e.total += Number(p.amount);
            map.set(p.type, e);
        }
        return [...map.values()].sort((a, b) => b.total - a.total);
    }

    // 6. Report by Tax
    async byTax(storeId: string, from?: string, to?: string) {
        const lines = await this.prisma.receiptLine.findMany({
            where: { receipt: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) } },
            include: { item: { include: { tax: { select: { id: true, name: true, rate: true } } } } },
        });

        const map = new Map<string, { taxId: string; name: string; rate: number; taxableAmount: number; taxCollected: number }>();
        for (const l of lines) {
            const tax = l.item.tax;
            if (!tax) continue;
            const e = map.get(tax.id) ?? { taxId: tax.id, name: tax.name, rate: Number(tax.rate), taxableAmount: 0, taxCollected: 0 };
            e.taxableAmount += Number(l.unitPrice) * Number(l.quantity) - Number(l.discountAmount);
            e.taxCollected += Number(l.taxAmount);
            map.set(tax.id, e);
        }
        return [...map.values()];
    }

    // 7. Report by Discount
    async byDiscount(storeId: string, from?: string, to?: string) {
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

    // 8. Receipts Summary
    async receiptsSummary(storeId: string, from?: string, to?: string) {
        const receipts = await this.prisma.receipt.findMany({
            where: { storeId, status: 'COMPLETED', ...this.dateFilter(from, to) },
            include: { payments: true, lines: true },
            orderBy: { createdAt: 'asc' },
        });

        const subtotals = receipts.reduce(
            (acc, r) => ({
                count: acc.count + 1,
                subtotal: acc.subtotal + Number(r.subtotal),
                discounts: acc.discounts + Number(r.discountAmount),
                taxes: acc.taxes + Number(r.taxAmount),
                total: acc.total + Number(r.total),
            }),
            { count: 0, subtotal: 0, discounts: 0, taxes: 0, total: 0 },
        );

        // Group by day for chart
        const byDay = new Map<string, number>();
        for (const r of receipts) {
            const day = r.createdAt.toISOString().slice(0, 10);
            byDay.set(day, (byDay.get(day) ?? 0) + Number(r.total));
        }

        return {
            ...subtotals,
            dailyChart: [...byDay.entries()].map(([date, total]) => ({ date, total })),
        };
    }

    // 9. Cash Register Report
    async cashRegister(storeId: string, from?: string, to?: string) {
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

    // Summary for Dashboard
    async dashboard(storeId: string) {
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

        const filteredLowStock = lowStockItems.filter((si) =>
            si.lowStockAlert != null && Number(si.stock) <= Number(si.lowStockAlert),
        );

        return {
            today: {
                sales: Number(todaySales._sum.total ?? 0),
                transactions: todaySales._count,
            },
            totals: { items: totalItems, customers: totalCustomers },
            lowStockAlerts: filteredLowStock.length,
        };
    }
}
