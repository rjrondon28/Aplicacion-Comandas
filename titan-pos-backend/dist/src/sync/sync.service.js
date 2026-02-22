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
exports.SyncService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SyncService = class SyncService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async pull(storeId, lastPulledAt) {
        const since = lastPulledAt ? new Date(lastPulledAt) : new Date(0);
        const [categories, items, itemVariants, storeItems, customers, receipts, receiptLines, taxes,] = await Promise.all([
            this.prisma.category.findMany({ where: { OR: [{ updatedAt: { gte: since } }, { deletedAt: { gte: since } }] } }),
            this.prisma.item.findMany({ where: { OR: [{ updatedAt: { gte: since } }, { deletedAt: { gte: since } }] } }),
            this.prisma.itemVariant.findMany({ where: { OR: [{ updatedAt: { gte: since } }, { deletedAt: { gte: since } }] } }),
            this.prisma.storeItem.findMany({ where: { storeId, OR: [{ updatedAt: { gte: since } }] } }),
            this.prisma.customer.findMany({ where: { OR: [{ updatedAt: { gte: since } }, { deletedAt: { gte: since } }] } }),
            this.prisma.receipt.findMany({ where: { storeId, OR: [{ updatedAt: { gte: since } }] } }),
            this.prisma.receiptLine.findMany({ where: { receipt: { storeId, createdAt: { gte: since } } } }),
            this.prisma.tax.findMany({ where: { storeId, OR: [{ updatedAt: { gte: since } }] } }),
        ]);
        const timestamp = Date.now();
        return {
            changes: {
                categories: this.splitChanges(categories),
                items: this.splitChanges(items),
                item_variants: this.splitChanges(itemVariants),
                store_items: { created: storeItems, updated: [], deleted: [] },
                customers: this.splitChanges(customers),
                receipts: { created: receipts, updated: [], deleted: [] },
                receipt_lines: { created: receiptLines, updated: [], deleted: [] },
                taxes: { created: taxes, updated: [], deleted: [] },
            },
            timestamp,
        };
    }
    splitChanges(records) {
        const created = [];
        const updated = [];
        const deleted = [];
        for (const r of records) {
            if (r.deletedAt) {
                deleted.push(r.id);
            }
            else {
                created.push(r);
            }
        }
        return { created, updated, deleted };
    }
    async push(storeId, changes, userId) {
        const results = [];
        if (changes.receipts?.created?.length) {
            for (const r of changes.receipts.created) {
                try {
                    const exists = r.localId
                        ? await this.prisma.receipt.findUnique({ where: { localId: r.localId } })
                        : null;
                    if (!exists) {
                        await this.prisma.receipt.create({
                            data: {
                                receiptNumber: r.receiptNumber ?? `OFFLINE-${Date.now()}`,
                                storeId,
                                userId,
                                localId: r.localId,
                                syncedAt: new Date(),
                                subtotal: r.subtotal,
                                discountAmount: r.discountAmount ?? 0,
                                taxAmount: r.taxAmount ?? 0,
                                total: r.total,
                                status: 'COMPLETED',
                            },
                        });
                        results.push(`receipt:${r.localId}:synced`);
                    }
                }
                catch (e) {
                    results.push(`receipt:${r.localId}:conflict`);
                }
            }
        }
        if (changes.customers?.created?.length) {
            for (const c of changes.customers.created) {
                await this.prisma.customer.upsert({
                    where: { id: c.id },
                    update: c,
                    create: { id: c.id, name: c.name, email: c.email, phone: c.phone },
                });
            }
        }
        await this.prisma.syncLog.create({
            data: { deviceId: changes.deviceId ?? 'unknown', storeId, pushedAt: new Date() },
        });
        return { accepted: results, timestamp: Date.now() };
    }
};
exports.SyncService = SyncService;
exports.SyncService = SyncService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SyncService);
//# sourceMappingURL=sync.service.js.map