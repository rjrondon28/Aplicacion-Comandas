import { TaxesService, CreateTaxDto } from './taxes.service';
export declare class TaxesController {
    private service;
    constructor(service: TaxesService);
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
