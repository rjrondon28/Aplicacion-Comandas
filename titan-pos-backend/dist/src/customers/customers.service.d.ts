import { PrismaService } from '../prisma/prisma.service';
export declare class CreateCustomerDto {
    name: string;
    email?: string;
    phone?: string;
    notes?: string;
}
export declare class CustomersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateCustomerDto): import(".prisma/client").Prisma.Prisma__CustomerClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(search?: string): import(".prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    findOne(id: string): Promise<{
        receipts: ({
            lines: {
                id: string;
                name: string;
                itemId: string;
                variantId: string | null;
                quantity: import("@prisma/client/runtime/library").Decimal;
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
        })[];
    } & {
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
    }>;
    update(id: string, dto: Partial<CreateCustomerDto>): Promise<{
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
    }>;
    addPoints(id: string, points: number): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
