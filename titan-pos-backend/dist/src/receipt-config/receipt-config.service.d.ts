import { PrismaService } from '../prisma/prisma.service';
export declare const DEFAULT_SECTIONS: {
    key: string;
    label: string;
    enabled: boolean;
}[];
export declare class UpdateReceiptConfigDto {
    sections?: {
        key: string;
        label: string;
        enabled: boolean;
    }[];
    headerTitle?: string;
    footerText?: string;
    logoUrl?: string;
}
export declare class ReceiptConfigService {
    private prisma;
    constructor(prisma: PrismaService);
    getOrCreate(storeId: string): Promise<{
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
    updateLogo(storeId: string, logoUrl: string): Promise<{
        id: string;
        updatedAt: Date;
        logoUrl: string | null;
        storeId: string;
        footerText: string | null;
        sections: import("@prisma/client/runtime/library").JsonValue;
        headerTitle: string | null;
    }>;
}
