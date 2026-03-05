import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

// ── Secciones por defecto ─────────────────────────────────────────────────────
export const DEFAULT_SECTIONS = [
    { key: 'logo', label: 'Logo de la tienda', enabled: true },
    { key: 'storeName', label: 'Nombre de la tienda', enabled: true },
    { key: 'storeAddress', label: 'Dirección de la tienda', enabled: true },
    { key: 'storePhone', label: 'Teléfono de la tienda', enabled: false },
    { key: 'storeEmail', label: 'Email de la tienda', enabled: false },
    { key: 'taxNumber', label: 'RIF / NIT / Tax ID', enabled: false },
    { key: 'divider1', label: '── Separador ──', enabled: true },
    { key: 'receiptNumber', label: 'Número de recibo', enabled: true },
    { key: 'date', label: 'Fecha y hora', enabled: true },
    { key: 'employeeName', label: 'Nombre del empleado', enabled: true },
    { key: 'customerName', label: 'Nombre del cliente', enabled: true },
    { key: 'divider2', label: '── Separador ──', enabled: true },
    { key: 'orderItems', label: 'Artículos del pedido', enabled: true },
    { key: 'itemDescription', label: 'Descripción de artículos', enabled: false },
    { key: 'divider3', label: '── Separador ──', enabled: true },
    { key: 'subtotal', label: 'Subtotal', enabled: true },
    { key: 'tax', label: 'Impuesto', enabled: true },
    { key: 'discount', label: 'Descuento', enabled: true },
    { key: 'total', label: 'Total', enabled: true },
    { key: 'paymentMethod', label: 'Método de pago', enabled: true },
    { key: 'divider4', label: '── Separador ──', enabled: true },
    { key: 'footerText', label: 'Texto de pie de recibo', enabled: true },
    { key: 'qrCode', label: 'Código QR del recibo', enabled: false },
];

export class UpdateReceiptConfigDto {
    sections?: { key: string; label: string; enabled: boolean }[];
    headerTitle?: string;
    footerText?: string;
    logoUrl?: string;
}

@Injectable()
export class ReceiptConfigService {
    constructor(private prisma: PrismaService) { }

    async getOrCreate(storeId: string) {
        let config = await this.prisma.receiptConfig.findUnique({ where: { storeId } });
        if (!config) {
            config = await this.prisma.receiptConfig.create({
                data: { storeId, sections: DEFAULT_SECTIONS as any },
            });
        }
        // Merging: añadir secciones nuevas que no existan en la config guardada
        const saved = config.sections as any[];
        const merged = DEFAULT_SECTIONS.map(def => {
            const existing = saved.find((s: any) => s.key === def.key);
            return existing ?? def;
        });
        return { ...config, sections: merged };
    }

    async update(storeId: string, dto: UpdateReceiptConfigDto) {
        const exists = await this.prisma.receiptConfig.findUnique({ where: { storeId } });
        if (exists) {
            return this.prisma.receiptConfig.update({
                where: { storeId },
                data: { ...(dto as any) },
            });
        }
        return this.prisma.receiptConfig.create({
            data: { storeId, sections: DEFAULT_SECTIONS as any, ...dto },
        });
    }

    async updateLogo(storeId: string, logoUrl: string) {
        return this.update(storeId, { logoUrl });
    }
}
