import { ReceiptConfigService, UpdateReceiptConfigDto } from './receipt-config.service';
export declare class ReceiptConfigController {
    private service;
    constructor(service: ReceiptConfigService);
    get(storeId: string): Promise<{
        sections: any[];
        id: string;
        updatedAt: Date;
        logoUrl: string | null;
        storeId: string;
        footerText: string | null;
        headerTitle: string | null;
    }>;
    update(storeId: string, dto: UpdateReceiptConfigDto): Promise<{
        id: string;
        updatedAt: Date;
        logoUrl: string | null;
        storeId: string;
        footerText: string | null;
        sections: import("@prisma/client/runtime/library").JsonValue;
        headerTitle: string | null;
    }>;
    uploadLogo(storeId: string, req: any): Promise<{
        id: string;
        updatedAt: Date;
        logoUrl: string | null;
        storeId: string;
        footerText: string | null;
        sections: import("@prisma/client/runtime/library").JsonValue;
        headerTitle: string | null;
    }>;
}
