import { PrismaService } from '../prisma/prisma.service';
import { UserRole } from '@prisma/client';
export declare class CreateEmployeeDto {
    name: string;
    email: string;
    password: string;
    pin: string;
    storeId: string;
    role?: UserRole;
}
export declare class UpdateRoleDto {
    role: UserRole;
}
export declare class EmployeesService {
    private prisma;
    constructor(prisma: PrismaService);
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
            pin: string | null;
            storeId: string;
        } & {
            id: string;
            createdAt: Date;
            pin: string | null;
            storeId: string;
            userId: string;
        })[];
    }[]>;
    findOne(id: string): Promise<{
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
    } & {
        id: string;
        email: string;
        passwordHash: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateEmployeeDto): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateRole(id: string, role: UserRole): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updatePin(userId: string, storeId: string, newPin: string): Promise<{
        id: string;
        createdAt: Date;
        pin: string | null;
        storeId: string;
        userId: string;
    }>;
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
    clockIn(userId: string): Promise<{
        id: string;
        userId: string;
        clockIn: Date;
        clockOut: Date | null;
    }>;
    clockOut(userId: string): Promise<{
        id: string;
        userId: string;
        clockIn: Date;
        clockOut: Date | null;
    } | null>;
    getClockHistory(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        clockIn: Date;
        clockOut: Date | null;
    }[]>;
}
