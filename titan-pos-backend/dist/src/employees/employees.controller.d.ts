import { EmployeesService, CreateEmployeeDto, UpdateRoleDto } from './employees.service';
declare class UpdatePinDto {
    storeId: string;
    pin: string;
}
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
    updateRole(id: string, dto: UpdateRoleDto): Promise<{
        id: string;
        email: string;
        passwordHash: string;
        name: string;
        role: import(".prisma/client").$Enums.UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updatePin(id: string, dto: UpdatePinDto): Promise<{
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
}
export {};
