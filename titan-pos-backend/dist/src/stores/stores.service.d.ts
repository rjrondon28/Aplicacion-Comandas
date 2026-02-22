import { PrismaService } from '../prisma/prisma.service';
export declare class CreateStoreDto {
    name: string;
    address?: string;
    phone?: string;
    email?: string;
    taxNumber?: string;
    currency?: string;
    timezone?: string;
    logoUrl?: string;
    receiptNote?: string;
}
export declare class StoresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateStoreDto): import(".prisma/client").Prisma.Prisma__StoreClient<{
        id: string;
        email: string | null;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        phone: string | null;
        taxNumber: string | null;
        currency: string;
        timezone: string;
        logoUrl: string | null;
        receiptNote: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
        _count: {
            employees: number;
        };
    } & {
        id: string;
        email: string | null;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        phone: string | null;
        taxNumber: string | null;
        currency: string;
        timezone: string;
        logoUrl: string | null;
        receiptNote: string | null;
    })[]>;
    findOne(id: string): Promise<{
        taxes: {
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
        printers: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            address: string;
            storeId: string;
            type: import(".prisma/client").$Enums.PrinterType;
            isDefault: boolean;
        }[];
    } & {
        id: string;
        email: string | null;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        phone: string | null;
        taxNumber: string | null;
        currency: string;
        timezone: string;
        logoUrl: string | null;
        receiptNote: string | null;
    }>;
    update(id: string, dto: Partial<CreateStoreDto>): Promise<{
        id: string;
        email: string | null;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        phone: string | null;
        taxNumber: string | null;
        currency: string;
        timezone: string;
        logoUrl: string | null;
        receiptNote: string | null;
    }>;
    addEmployee(storeId: string, userId: string, pin?: string): Promise<{
        id: string;
        createdAt: Date;
        pin: string | null;
        storeId: string;
        userId: string;
    }>;
}
