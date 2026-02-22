import { EmployeesService } from './employees.service';
export declare class EmployeesController {
    private service;
    constructor(service: EmployeesService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        email: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        createdAt: Date;
        stores: ({
            store: {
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
            };
        } & {
            id: string;
            createdAt: Date;
            pin: string | null;
            storeId: string;
            userId: string;
        })[];
    }[]>;
    clockIn(id: string): Promise<{
        id: string;
        userId: string;
        clockIn: Date;
        clockOut: Date | null;
    }>;
    clockOut(id: string): Promise<{
        id: string;
        userId: string;
        clockIn: Date;
        clockOut: Date | null;
    } | null>;
    getClockHistory(id: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        clockIn: Date;
        clockOut: Date | null;
    }[]>;
    deactivate(id: string): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
