import { IsString, IsOptional, IsUUID, IsNumber, Min, IsArray, ValidateNested, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { PaymentType } from '@prisma/client';

export class CreatePaymentDto {
    @ApiProperty({ enum: PaymentType }) @IsEnum(PaymentType) type: PaymentType;
    @ApiProperty() @IsNumber() @Min(0) amount: number;
    @ApiProperty({ required: false }) @IsOptional() @IsString() note?: string;
}

export class CreateReceiptLineDto {
    @ApiProperty() @IsUUID() itemId: string;
    @ApiProperty({ required: false }) @IsOptional() @IsUUID() variantId?: string;
    @ApiProperty() @IsNumber() @Min(0.001) quantity: number;
    @ApiProperty() @IsNumber() @Min(0) unitPrice: number;
    @ApiProperty({ required: false }) @IsOptional() @IsNumber() @Min(0) discountAmount?: number;
    @ApiProperty({ required: false }) @IsOptional() @IsArray() modifierIds?: string[];
}

export class CreateReceiptDto {
    @ApiProperty() @IsUUID() storeId: string;
    @ApiProperty({ required: false }) @IsOptional() @IsUUID() customerId?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsUUID() cashSessionId?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() note?: string;
    @ApiProperty({ required: false }) @IsOptional() @IsString() localId?: string;
    @ApiProperty({ type: [CreateReceiptLineDto] })
    @ValidateNested({ each: true })
    @IsArray()
    @Type(() => CreateReceiptLineDto)
    lines: CreateReceiptLineDto[];
    @ApiProperty({ type: [CreatePaymentDto] })
    @ValidateNested({ each: true })
    @IsArray()
    @Type(() => CreatePaymentDto)
    payments: CreatePaymentDto[];
}

export class RefundReceiptDto {
    @ApiProperty({ required: false }) @IsOptional() @IsString() reason?: string;
}
