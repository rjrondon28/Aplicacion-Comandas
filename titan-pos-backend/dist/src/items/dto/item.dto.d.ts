export declare class CreateVariantDto {
    name: string;
    sku?: string;
    barcode?: string;
    price: number;
    cost?: number;
}
export declare class CreateItemDto {
    name: string;
    description?: string;
    imageUrl?: string;
    categoryId?: string;
    taxId?: string;
    variants: CreateVariantDto[];
    modifierGroupIds?: string[];
}
declare const UpdateItemDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateItemDto>>;
export declare class UpdateItemDto extends UpdateItemDto_base {
    isActive?: boolean;
    isFavorite?: boolean;
}
export declare class UpdateStoreItemDto {
    price?: number;
    cost?: number;
    stock?: number;
    lowStockAlert?: number;
    trackInventory?: boolean;
}
export {};
