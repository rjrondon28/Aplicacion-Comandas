import { PrismaService } from '../prisma/prisma.service';
export declare class ReportsService {
    private prisma;
    constructor(prisma: PrismaService);
    private dateFilter;
    byItem(storeId: string, from?: string, to?: string): Promise<{
        itemId: string;
        name: string;
        qty: number;
        gross: number;
        discount: number;
        tax: number;
        net: number;
    }[]>;
    byCategory(storeId: string, from?: string, to?: string): Promise<{
        categoryId: string;
        name: string;
        qty: number;
        net: number;
    }[]>;
    byModifier(storeId: string, from?: string, to?: string): Promise<{
        modifierId: string;
        name: string;
        count: number;
        total: number;
    }[]>;
    byEmployee(storeId: string, from?: string, to?: string): Promise<{
        userId: string;
        name: string;
        count: number;
        total: number;
    }[]>;
    byPaymentType(storeId: string, from?: string, to?: string): Promise<{
        type: string;
        count: number;
        total: number;
    }[]>;
    byTax(storeId: string, from?: string, to?: string): Promise<{
        taxId: string;
        name: string;
        rate: number;
        taxableAmount: number;
        taxCollected: number;
    }[]>;
    byDiscount(storeId: string, from?: string, to?: string): Promise<{
        receipts: {
            id: string;
            createdAt: Date;
            discountAmount: import("@prisma/client/runtime/library").Decimal;
            receiptNumber: string;
            total: import("@prisma/client/runtime/library").Decimal;
        }[];
        totalDiscounted: number;
        count: number;
    }>;
    receiptsSummary(storeId: string, from?: string, to?: string): Promise<{
        dailyChart: {
            date: string;
            total: number;
        }[];
        count: number;
        subtotal: number;
        discounts: number;
        taxes: number;
        total: number;
    }>;
    cashRegister(storeId: string, from?: string, to?: string): Promise<{
        difference: number | null;
        user: {
            id: string;
            name: string;
        };
        id: string;
        storeId: string;
        userId: string;
        note: string | null;
        status: import(".prisma/client").$Enums.CashSessionStatus;
        openingBalance: import("@prisma/client/runtime/library").Decimal;
        closingBalance: import("@prisma/client/runtime/library").Decimal | null;
        openedAt: Date;
        closedAt: Date | null;
    }[]>;
    dashboard(storeId: string): Promise<{
        today: {
            sales: number;
            transactions: number;
        };
        totals: {
            items: number;
            customers: number;
        };
        lowStockAlerts: number;
    }>;
}
