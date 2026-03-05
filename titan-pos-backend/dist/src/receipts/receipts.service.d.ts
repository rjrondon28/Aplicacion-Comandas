import { PrismaService } from '../prisma/prisma.service';
import { CreateReceiptDto, RefundReceiptDto } from './dto/receipt.dto';
import { EventsGateway } from '../events/events.gateway';
export declare class ReceiptsService {
    private prisma;
    private events;
    constructor(prisma: PrismaService, events: EventsGateway);
    private generateReceiptNumber;
    create(dto: CreateReceiptDto, userId: string): Promise<{
        user: {
            id: string;
            name: string;
        };
        customer: {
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
        } | null;
        lines: ({
            item: {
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
            };
            modifiers: {
                id: string;
                name: string;
                priceAdded: import("@prisma/client/runtime/library").Decimal;
                modifierId: string;
                lineId: string;
            }[];
            variant: {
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
            } | null;
        } & {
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
        })[];
        payments: {
            id: string;
            createdAt: Date;
            type: import(".prisma/client").$Enums.PaymentType;
            amount: import("@prisma/client/runtime/library").Decimal;
            note: string | null;
            receiptId: string;
        }[];
    } & {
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
    }>;
    findAll(storeId: string, from?: string, to?: string, limit?: number, offset?: number): import(".prisma/client").Prisma.PrismaPromise<({
        user: {
            id: string;
            name: string;
        };
        customer: {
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
        } | null;
        lines: {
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
        payments: {
            id: string;
            createdAt: Date;
            type: import(".prisma/client").$Enums.PaymentType;
            amount: import("@prisma/client/runtime/library").Decimal;
            note: string | null;
            receiptId: string;
        }[];
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        user: {
            id: string;
            name: string;
        };
        customer: {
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
        } | null;
        lines: ({
            item: {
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
            };
            modifiers: {
                id: string;
                name: string;
                priceAdded: import("@prisma/client/runtime/library").Decimal;
                modifierId: string;
                lineId: string;
            }[];
            variant: {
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
            } | null;
        } & {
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
        })[];
        payments: {
            id: string;
            createdAt: Date;
            type: import(".prisma/client").$Enums.PaymentType;
            amount: import("@prisma/client/runtime/library").Decimal;
            note: string | null;
            receiptId: string;
        }[];
    } & {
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
    }>;
    refund(id: string, userId: string, dto: RefundReceiptDto): Promise<{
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
    }>;
}
