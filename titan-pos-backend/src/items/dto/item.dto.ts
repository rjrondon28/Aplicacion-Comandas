import { IsString, IsOptional, IsBoolean, IsUUID, IsNumber, Min, ValidateNested, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';

export class CreateVariantDto {
    @ApiProperty() @IsString() name: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() sku?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() barcode?: string;
    @ApiProperty() @IsNumber() @Min(0) price: number;
    @ApiProperty({ required: false }) @IsOptional() @IsNumber() @Min(0) cost?: number;
}

export class CreateItemDto {
    @ApiProperty() @IsString() name: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() description?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() imageUrl?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsUUID() categoryId?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsUUID() taxId?: string;
    @ApiProperty({ type: [CreateVariantDto] })
    @ValidateNested({ each: true })
    @ArrayMinSize(1)
    @Type(() => CreateVariantDto)
    variants: CreateVariantDto[];
    @ApiProperty({ required: false }) @IsOptional() modifierGroupIds?: string[];
}

export class UpdateItemDto extends PartialType(CreateItemDto) {
    @ApiProperty({ required: false }) @IsOptional() @IsBoolean() isActive?: boolean;
    @ApiProperty({ required: false }) @IsOptional() @IsBoolean() isFavorite?: boolean;
}

export class UpdateStoreItemDto {
    @ApiProperty({ required: false }) @IsOptional() @IsNumber() price?: number;
    @ApiProperty({ required: false }) @IsOptional() @IsNumber() cost?: number;
    @ApiProperty({ required: false }) @IsOptional() @IsNumber() stock?: number;
    @ApiProperty({ required: false }) @IsOptional() @IsNumber() lowStockAlert?: number;
    @ApiProperty({ required: false }) @IsOptional() @IsBoolean() trackInventory?: boolean;
}
