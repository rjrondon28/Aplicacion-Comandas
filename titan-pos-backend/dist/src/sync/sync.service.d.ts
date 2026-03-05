import { PrismaService } from '../prisma/prisma.service';
export declare class SyncService {
    private prisma;
    constructor(prisma: PrismaService);
    pull(storeId: string, lastPulledAt: number | null): Promise<{
        changes: {
            categories: {
                created: {
                    id: string;
                    name: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    imageUrl: string | null;
                    deletedAt: Date | null;
                    color: string;
                    sortOrder: number;
                }[];
                updated: {
                    id: string;
                    name: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    imageUrl: string | null;
                    deletedAt: Date | null;
                    color: string;
                    sortOrder: number;
                }[];
                deleted: string[];
            };
            items: {
                created: {
                    id: string;
                    name: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    description: string | null;
                    categoryId: string | null;
                    taxId: string | null;
                    sellUnit: import(".prisma/client").$Enums.SellUnit;
                    isComposite: boolean;
                    itemColor: string | null;
                    itemShape: string | null;
                    imageUrl: string | null;
                    isFavorite: boolean;
                    deletedAt: Date | null;
                }[];
                updated: {
                    id: string;
                    name: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    description: string | null;
                    categoryId: string | null;
                    taxId: string | null;
                    sellUnit: import(".prisma/client").$Enums.SellUnit;
                    isComposite: boolean;
                    itemColor: string | null;
                    itemShape: string | null;
                    imageUrl: string | null;
                    isFavorite: boolean;
                    deletedAt: Date | null;
                }[];
                deleted: string[];
            };
            item_variants: {
                created: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    deletedAt: Date | null;
                    sku: string | null;
                    barcode: string | null;
                    itemId: string;
                }[];
                updated: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    deletedAt: Date | null;
                    sku: string | null;
                    barcode: string | null;
                    itemId: string;
                }[];
                deleted: string[];
            };
            store_items: {
                created: {
                    id: string;
                    updatedAt: Date;
                    storeId: string;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    trackInventory: boolean;
                    stock: import("@prisma/client/runtime/library").Decimal;
                    lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
                    itemId: string;
                    variantId: string | null;
                }[];
                updated: never[];
                deleted: never[];
            };
            customers: {
                created: {
                    id: string;
                    email: string | null;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    phone: string | null;
                    deletedAt: Date | null;
                    loyaltyPoints: number;
                    totalSpent: import("@prisma/client/runtime/library").Decimal;
                    visitCount: number;
                    notes: string | null;
                }[];
                updated: {
                    id: string;
                    email: string | null;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    phone: string | null;
                    deletedAt: Date | null;
                    loyaltyPoints: number;
                    totalSpent: import("@prisma/client/runtime/library").Decimal;
                    visitCount: number;
                    notes: string | null;
                }[];
                deleted: string[];
            };
            receipts: {
                created: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    storeId: string;
                    userId: string;
                    note: string | null;
                    discountAmount: import("@prisma/client/runtime/library").Decimal;
                    customerId: string | null;
                    cashSessionId: string | null;
                    localId: string | null;
                    taxAmount: import("@prisma/client/runtime/library").Decimal;
                    receiptNumber: string;
                    status: import(".prisma/client").$Enums.ReceiptStatus;
                    subtotal: import("@prisma/client/runtime/library").Decimal;
                    total: import("@prisma/client/runtime/library").Decimal;
                    syncedAt: Date | null;
                    refundOfId: string | null;
                }[];
                updated: never[];
                deleted: never[];
            };
            receipt_lines: {
                created: {
                    id: string;
                    name: string;
                    quantity: import("@prisma/client/runtime/library").Decimal;
                    itemId: string;
                    variantId: string | null;
                    unitPrice: import("@prisma/client/runtime/library").Decimal;
                    discountAmount: import("@prisma/client/runtime/library").Decimal;
                    taxAmount: import("@prisma/client/runtime/library").Decimal;
                    lineTotal: import("@prisma/client/runtime/library").Decimal;
                    receiptId: string;
                }[];
                updated: never[];
                deleted: never[];
            };
            taxes: {
                created: {
                    id: string;
                    name: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                    storeId: string;
                    type: import(".prisma/client").$Enums.TaxType;
                    rate: import("@prisma/client/runtime/library").Decimal;
                    isInclusive: boolean;
                }[];
                updated: never[];
                deleted: never[];
            };
        };
        timestamp: number;
    }>;
    private splitChanges;
    push(storeId: string, changes: any, userId: string): Promise<{
        accepted: string[];
        timestamp: number;
    }>;
}
