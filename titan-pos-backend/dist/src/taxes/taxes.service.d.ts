import { PrismaService } from '../prisma/prisma.service';
export declare class CreateTaxDto {
    name: string;
    storeId: string;
    rate: number;
    type?: 'PERCENTAGE' | 'FIXED';
    isInclusive?: boolean;
}
export declare class TaxesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateTaxDto): import(".prisma/client").Prisma.Prisma__TaxClient<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        storeId: string;
        type: import(".prisma/client").$Enums.TaxType;
        rate: import("@prisma/client/runtime/library").Decimal;
        isInclusive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findByStore(storeId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        storeId: string;
        type: import(".prisma/client").$Enums.TaxType;
        rate: import("@prisma/client/runtime/library").Decimal;
        isInclusive: boolean;
    }[]>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        storeId: string;
        type: import(".prisma/client").$Enums.TaxType;
        rate: import("@prisma/client/runtime/library").Decimal;
        isInclusive: boolean;
    }>;
}
