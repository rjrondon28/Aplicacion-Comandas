import { IsString, IsOptional, IsHexColor, IsInt, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PartialType } from '@nestjs/mapped-types';

export class CreateCategoryDto {
    @ApiProperty() @IsString() name: string;
    @ApiProperty({ required: false }) @IsOptional() @IsHexColor() color?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() imageUrl?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsInt() sortOrder?: number;
}

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {
    @ApiProperty({ required: false }) @IsOptional() @IsBoolean() isActive?: boolean;
}
