import { ReportsService } from './reports.service';
export declare class ReportsController {
    private service;
    constructor(service: ReportsService);
    byItem(s: string, f?: string, t?: string): Promise<{
        itemId: string;
        name: string;
        qty: number;
        gross: number;
        discount: number;
        tax: number;
        net: number;
    }[]>;
    byCategory(s: string, f?: string, t?: string): Promise<{
        categoryId: string;
        name: string;
        qty: number;
        net: number;
    }[]>;
    byModifier(s: string, f?: string, t?: string): Promise<{
        modifierId: string;
        name: string;
        count: number;
        total: number;
    }[]>;
    byEmployee(s: string, f?: string, t?: string): Promise<{
        userId: string;
        name: string;
        count: number;
        total: number;
    }[]>;
    byPaymentType(s: string, f?: string, t?: string): Promise<{
        type: string;
        count: number;
        total: number;
    }[]>;
    byTax(s: string, f?: string, t?: string): Promise<{
        taxId: string;
        name: string;
        rate: number;
        taxableAmount: number;
        taxCollected: number;
    }[]>;
    byDiscount(s: string, f?: string, t?: string): Promise<{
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
    receiptsSummary(s: string, f?: string, t?: string): Promise<{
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
    cashRegister(s: string, f?: string, t?: string): Promise<{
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
    dashboard(s: string): Promise<{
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
