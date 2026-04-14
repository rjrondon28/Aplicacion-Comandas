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
    storeId?: string;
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
            name: string;
            isActive: boolean;
            id: string;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        tax: {
            name: string;
            isActive: boolean;
            storeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rate: import("@prisma/client/runtime/library").Decimal;
            type: import(".prisma/client").$Enums.TaxType;
            isInclusive: boolean;
        } | null;
        variants: {
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                modifiers: {
                    name: string;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    groupId: string;
                    priceAdjustment: import("@prisma/client/runtime/library").Decimal;
                }[];
            } & {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                isRequired: boolean;
                allowMultiple: boolean;
            };
        } & {
            groupId: string;
            itemId: string;
        })[];
        name: string;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isActive: boolean;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        id: string;
        imageUrl: string | null;
        isFavorite: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    findAll(categoryId?: string, includeInactive?: boolean): import(".prisma/client").Prisma.PrismaPromise<({
        category: {
            name: string;
            isActive: boolean;
            id: string;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        tax: {
            name: string;
            isActive: boolean;
            storeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rate: import("@prisma/client/runtime/library").Decimal;
            type: import(".prisma/client").$Enums.TaxType;
            isInclusive: boolean;
        } | null;
        variants: {
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                modifiers: {
                    name: string;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    groupId: string;
                    priceAdjustment: import("@prisma/client/runtime/library").Decimal;
                }[];
            } & {
                name: string;
                id: string;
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
                    name: string;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    deletedAt: Date | null;
                    sku: string | null;
                    barcode: string | null;
                    itemId: string;
                }[];
            } & {
                name: string;
                description: string | null;
                categoryId: string | null;
                taxId: string | null;
                sellUnit: import(".prisma/client").$Enums.SellUnit;
                isActive: boolean;
                isComposite: boolean;
                itemColor: string | null;
                itemShape: string | null;
                id: string;
                imageUrl: string | null;
                isFavorite: boolean;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
            };
        } & {
            id: string;
            parentId: string;
            childId: string;
            quantity: import("@prisma/client/runtime/library").Decimal;
        })[];
    } & {
        name: string;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isActive: boolean;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        id: string;
        imageUrl: string | null;
        isFavorite: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    })[]>;
    findOne(id: string): Promise<{
        category: {
            name: string;
            isActive: boolean;
            id: string;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        tax: {
            name: string;
            isActive: boolean;
            storeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rate: import("@prisma/client/runtime/library").Decimal;
            type: import(".prisma/client").$Enums.TaxType;
            isInclusive: boolean;
        } | null;
        variants: {
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                modifiers: {
                    name: string;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    groupId: string;
                    priceAdjustment: import("@prisma/client/runtime/library").Decimal;
                }[];
            } & {
                name: string;
                id: string;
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
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            trackInventory: boolean;
            stock: import("@prisma/client/runtime/library").Decimal;
            lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
            storeId: string;
            id: string;
            updatedAt: Date;
            itemId: string;
            variantId: string | null;
        }[];
        compositeOf: ({
            child: {
                variants: {
                    name: string;
                    price: import("@prisma/client/runtime/library").Decimal;
                    cost: import("@prisma/client/runtime/library").Decimal;
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    deletedAt: Date | null;
                    sku: string | null;
                    barcode: string | null;
                    itemId: string;
                }[];
            } & {
                name: string;
                description: string | null;
                categoryId: string | null;
                taxId: string | null;
                sellUnit: import(".prisma/client").$Enums.SellUnit;
                isActive: boolean;
                isComposite: boolean;
                itemColor: string | null;
                itemShape: string | null;
                id: string;
                imageUrl: string | null;
                isFavorite: boolean;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
            };
        } & {
            id: string;
            parentId: string;
            childId: string;
            quantity: import("@prisma/client/runtime/library").Decimal;
        })[];
    } & {
        name: string;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isActive: boolean;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        id: string;
        imageUrl: string | null;
        isFavorite: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    update(id: string, dto: UpdateItemDto & {
        storeId?: string;
    }): Promise<{
        category: {
            name: string;
            isActive: boolean;
            id: string;
            imageUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            color: string;
            sortOrder: number;
        } | null;
        tax: {
            name: string;
            isActive: boolean;
            storeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            rate: import("@prisma/client/runtime/library").Decimal;
            type: import(".prisma/client").$Enums.TaxType;
            isInclusive: boolean;
        } | null;
        variants: {
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        }[];
        modifiers: ({
            group: {
                name: string;
                id: string;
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
                name: string;
                description: string | null;
                categoryId: string | null;
                taxId: string | null;
                sellUnit: import(".prisma/client").$Enums.SellUnit;
                isActive: boolean;
                isComposite: boolean;
                itemColor: string | null;
                itemShape: string | null;
                id: string;
                imageUrl: string | null;
                isFavorite: boolean;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
            };
        } & {
            id: string;
            parentId: string;
            childId: string;
            quantity: import("@prisma/client/runtime/library").Decimal;
        })[];
    } & {
        name: string;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isActive: boolean;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        id: string;
        imageUrl: string | null;
        isFavorite: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    updateImage(id: string, imageUrl: string): Promise<{
        name: string;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isActive: boolean;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        id: string;
        imageUrl: string | null;
        isFavorite: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    remove(id: string): Promise<{
        name: string;
        description: string | null;
        categoryId: string | null;
        taxId: string | null;
        sellUnit: import(".prisma/client").$Enums.SellUnit;
        isActive: boolean;
        isComposite: boolean;
        itemColor: string | null;
        itemShape: string | null;
        id: string;
        imageUrl: string | null;
        isFavorite: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    updateStoreItem(storeId: string, itemId: string, variantId: string | undefined, dto: UpdateStoreItemDto): Promise<{
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        trackInventory: boolean;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
        storeId: string;
        id: string;
        updatedAt: Date;
        itemId: string;
        variantId: string | null;
    }>;
    getStoreItems(storeId: string): import(".prisma/client").Prisma.PrismaPromise<({
        item: {
            category: {
                name: string;
                isActive: boolean;
                id: string;
                imageUrl: string | null;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                color: string;
                sortOrder: number;
            } | null;
            tax: {
                name: string;
                isActive: boolean;
                storeId: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                rate: import("@prisma/client/runtime/library").Decimal;
                type: import(".prisma/client").$Enums.TaxType;
                isInclusive: boolean;
            } | null;
        } & {
            name: string;
            description: string | null;
            categoryId: string | null;
            taxId: string | null;
            sellUnit: import(".prisma/client").$Enums.SellUnit;
            isActive: boolean;
            isComposite: boolean;
            itemColor: string | null;
            itemShape: string | null;
            id: string;
            imageUrl: string | null;
            isFavorite: boolean;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
        };
        variant: {
            name: string;
            price: import("@prisma/client/runtime/library").Decimal;
            cost: import("@prisma/client/runtime/library").Decimal;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            sku: string | null;
            barcode: string | null;
            itemId: string;
        } | null;
    } & {
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        trackInventory: boolean;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
        storeId: string;
        id: string;
        updatedAt: Date;
        itemId: string;
        variantId: string | null;
    })[]>;
    getStoreItemByItemAndStore(itemId: string, storeId: string): import(".prisma/client").Prisma.Prisma__StoreItemClient<{
        price: import("@prisma/client/runtime/library").Decimal;
        cost: import("@prisma/client/runtime/library").Decimal;
        trackInventory: boolean;
        stock: import("@prisma/client/runtime/library").Decimal;
        lowStockAlert: import("@prisma/client/runtime/library").Decimal | null;
        storeId: string;
        id: string;
        updatedAt: Date;
        itemId: string;
        variantId: string | null;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    getCompositePrice(parentId: string): Promise<number>;
}
export {};
