import { PrismaService } from '../prisma/prisma.service';
import { CreateItemDto, UpdateItemDto, UpdateStoreItemDto } from './dto/item.dto';
export declare class ItemsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateItemDto): Promise<{
        category: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            imageUrl: string | null;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        variants: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string | null;
            barcode: string | null;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                modifiers: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    groupId: string;
                    priceAdjustment: import("@prisma/client/runtime/library").Decimal;
                }[];
            } & {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                isRequired: boolean;
                allowMultiple: boolean;
            };
        } & {
            groupId: string;
            itemId: string;
        })[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        categoryId: string | null;
        taxId: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    findAll(categoryId?: string): import(".prisma/client").Prisma.PrismaPromise<({
        category: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            imageUrl: string | null;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        variants: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string | null;
            barcode: string | null;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                modifiers: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    groupId: string;
                    priceAdjustment: import("@prisma/client/runtime/library").Decimal;
                }[];
            } & {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                isRequired: boolean;
                allowMultiple: boolean;
            };
        } & {
            groupId: string;
            itemId: string;
        })[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        categoryId: string | null;
        taxId: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    })[]>;
    findOne(id: string): Promise<{
        category: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            imageUrl: string | null;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        tax: {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            storeId: string;
            type: import(".prisma/client").$Enums.TaxType;
            rate: import("@prisma/client/runtime/library").Decimal;
            isInclusive: boolean;
        } | null;
        variants: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string | null;
            barcode: string | null;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                modifiers: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    groupId: string;
                    priceAdjustment: import("@prisma/client/runtime/library").Decimal;
                }[];
            } & {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                isRequired: boolean;
                allowMultiple: boolean;
            };
        } & {
            groupId: string;
            itemId: string;
        })[];
        storeItems: {
            id: string;
            updatedAt: Date;
            storeId: string;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            stock: import("@prisma/client/runtime/library").Decimal;
            lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
            trackInventory: boolean;
            itemId: string;
            variantId: string | null;
        }[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        categoryId: string | null;
        taxId: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    update(id: string, dto: UpdateItemDto): Promise<{
        variants: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string | null;
            barcode: string | null;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            itemId: string;
        }[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        categoryId: string | null;
        taxId: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        categoryId: string | null;
        taxId: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    updateStoreItem(storeId: string, itemId: string, variantId: string | undefined, dto: UpdateStoreItemDto): Promise<{
        id: string;
        updatedAt: Date;
        storeId: string;
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
        trackInventory: boolean;
        itemId: string;
        variantId: string | null;
    }>;
    getStoreItems(storeId: string): import(".prisma/client").Prisma.PrismaPromise<({
        item: {
            category: {
                id: string;
                name: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                imageUrl: string | null;
                deletedAt: Date | null;
                color: string;
                sortOrder: number;
            } | null;
        } & {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            imageUrl: string | null;
            categoryId: string | null;
            taxId: string | null;
            isFavorite: boolean;
            deletedAt: Date | null;
        };
        variant: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            sku: string | null;
            barcode: string | null;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            itemId: string;
        } | null;
    } & {
        id: string;
        updatedAt: Date;
        storeId: string;
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
        trackInventory: boolean;
        itemId: string;
        variantId: string | null;
    })[]>;
}
