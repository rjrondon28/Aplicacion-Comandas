import { PrismaService } from '../prisma/prisma.service';
import { SellUnit } from '@prisma/client';
export declare class CompositeComponentDto {
    childId: string;
    quantity: number;
}
export declare class CreateItemDto {
    name: string;
    description?: string;
    categoryId?: string;
    taxId?: string;
    discountId?: string;
    sellUnit?: SellUnit;
    isActive?: boolean;
    isComposite?: boolean;
    itemColor?: string;
    itemShape?: string;
    price?: number;
    cost?: number;
    trackInventory?: boolean;
    stock?: number;
    lowStockAlert?: number;
    modifierGroupIds?: string[];
    components?: CompositeComponentDto[];
}
declare const UpdateItemDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateItemDto>>;
export declare class UpdateItemDto extends UpdateItemDto_base {
}
export declare class UpdateStoreItemDto {
    price?: number;
    cost?: number;
    stock?: number;
    lowStockAlert?: number;
    trackInventory?: boolean;
}
export declare class ItemsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateItemDto): Promise<{
        components: any;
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
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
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
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        imageUrl: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    findAll(categoryId?: string, includeInactive?: boolean): import(".prisma/client").Prisma.PrismaPromise<({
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
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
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
        compositeOf: ({
            child: {
                variants: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    deletedAt: Date | null;
                    sku: string | null;
                    barcode: string | null;
                    itemId: string;
                }[];
            } & {
                id: string;
                name: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                categoryId: string | null;
                taxId: string | null;
                sellUnit: import(".prisma/client").$Enums.SellUnit;
                isComposite: boolean;
                itemColor: string | null;
                itemShape: string | null;
                imageUrl: string | null;
                isFavorite: boolean;
                deletedAt: Date | null;
            };
        } & {
            id: string;
            childId: string;
            quantity: import("@prisma/client/runtime/library").Decimal;
            parentId: string;
        })[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        imageUrl: string | null;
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
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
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
            trackInventory: boolean;
            stock: import("@prisma/client/runtime/library").Decimal;
            lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
            itemId: string;
            variantId: string | null;
        }[];
        compositeOf: ({
            child: {
                variants: {
                    id: string;
                    name: string;
                    createdAt: Date;
                    updatedAt: Date;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    deletedAt: Date | null;
                    sku: string | null;
                    barcode: string | null;
                    itemId: string;
                }[];
            } & {
                id: string;
                name: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                categoryId: string | null;
                taxId: string | null;
                sellUnit: import(".prisma/client").$Enums.SellUnit;
                isComposite: boolean;
                itemColor: string | null;
                itemShape: string | null;
                imageUrl: string | null;
                isFavorite: boolean;
                deletedAt: Date | null;
            };
        } & {
            id: string;
            childId: string;
            quantity: import("@prisma/client/runtime/library").Decimal;
            parentId: string;
        })[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        imageUrl: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    update(id: string, dto: UpdateItemDto): Promise<{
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
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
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
        compositeOf: ({
            child: {
                id: string;
                name: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                categoryId: string | null;
                taxId: string | null;
                sellUnit: import(".prisma/client").$Enums.SellUnit;
                isComposite: boolean;
                itemColor: string | null;
                itemShape: string | null;
                imageUrl: string | null;
                isFavorite: boolean;
                deletedAt: Date | null;
            };
        } & {
            id: string;
            childId: string;
            quantity: import("@prisma/client/runtime/library").Decimal;
            parentId: string;
        })[];
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        imageUrl: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    updateImage(id: string, imageUrl: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        imageUrl: string | null;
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
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        imageUrl: string | null;
        isFavorite: boolean;
        deletedAt: Date | null;
    }>;
    updateStoreItem(storeId: string, itemId: string, variantId: string | undefined, dto: UpdateStoreItemDto): Promise<{
        id: string;
        updatedAt: Date;
        storeId: string;
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        trackInventory: boolean;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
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
        } & {
            id: string;
            name: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            categoryId: string | null;
            taxId: string | null;
            sellUnit: import(".prisma/client").$Enums.SellUnit;
            isComposite: boolean;
            itemColor: string | null;
            itemShape: string | null;
            imageUrl: string | null;
            isFavorite: boolean;
            deletedAt: Date | null;
        };
        variant: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        } | null;
    } & {
        id: string;
        updatedAt: Date;
        storeId: string;
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        trackInventory: boolean;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
        itemId: string;
        variantId: string | null;
    })[]>;
    getCompositePrice(parentId: string): Promise<number>;
}
export {};
