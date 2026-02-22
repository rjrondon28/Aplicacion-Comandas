import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SyncService {
    constructor(private prisma: PrismaService) { }

    /**
     * WatermelonDB Sync Protocol - PULL
     * Returns all records changed since `lastPulledAt` for this store.
     */
    async pull(storeId: string, lastPulledAt: number | null) {
        const since = lastPulledAt ? new Date(lastPulledAt) : new Date(0);

        const [
            categories,
            items,
            itemVariants,
            storeItems,
            customers,
            receipts,
            receiptLines,
            taxes,
        ] = await Promise.all([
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

    private splitChanges<T extends { updatedAt?: Date | null; deletedAt?: Date | null }>(records: T[]) {
        const created: T[] = [];
        const updated: T[] = [];
        const deleted: string[] = [];
        for (const r of records) {
            if ((r as any).deletedAt) {
                deleted.push((r as any).id);
            } else {
                created.push(r); // For simplicity, treat all as created (client merges)
            }
        }
        return { created, updated, deleted };
    }

    /**
     * WatermelonDB Sync Protocol - PUSH
     * Receives offline changes from device and applies them.
     */
    async push(storeId: string, changes: any, userId: string) {
        const results: string[] = [];

        // Receipts created offline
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
                } catch (e) {
                    results.push(`receipt:${r.localId}:conflict`);
                }
            }
        }

        // Customers created offline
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
}
