import { PaymentType } from '@prisma/client';
export declare class CreatePaymentDto {
    type: PaymentType;
    amount: number;
    note?: string;
}
export declare class CreateReceiptLineDto {
    itemId: string;
    variantId?: string;
    quantity: number;
    unitPrice: number;
    discountAmount?: number;
    modifierIds?: string[];
}
export declare class CreateReceiptDto {
    storeId: string;
    customerId?: string;
    cashSessionId?: string;
    note?: string;
    localId?: string;
    lines: CreateReceiptLineDto[];
    payments: CreatePaymentDto[];
}
export declare class RefundReceiptDto {
    reason?: string;
}
