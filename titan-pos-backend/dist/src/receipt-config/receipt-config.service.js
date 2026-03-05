"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceiptConfigService = exports.UpdateReceiptConfigDto = exports.DEFAULT_SECTIONS = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
exports.DEFAULT_SECTIONS = [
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
class UpdateReceiptConfigDto {
    sections;
    headerTitle;
    footerText;
    logoUrl;
}
exports.UpdateReceiptConfigDto = UpdateReceiptConfigDto;
let ReceiptConfigService = class ReceiptConfigService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getOrCreate(storeId) {
        let config = await this.prisma.receiptConfig.findUnique({ where: { storeId } });
        if (!config) {
            config = await this.prisma.receiptConfig.create({
                data: { storeId, sections: exports.DEFAULT_SECTIONS },
            });
        }
        const saved = config.sections;
        const merged = exports.DEFAULT_SECTIONS.map(def => {
            const existing = saved.find((s) => s.key === def.key);
            return existing ?? def;
        });
        return { ...config, sections: merged };
    }
    async update(storeId, dto) {
        const exists = await this.prisma.receiptConfig.findUnique({ where: { storeId } });
        if (exists) {
            return this.prisma.receiptConfig.update({
                where: { storeId },
                data: { ...dto },
            });
        }
        return this.prisma.receiptConfig.create({
            data: { storeId, sections: exports.DEFAULT_SECTIONS, ...dto },
        });
    }
    async updateLogo(storeId, logoUrl) {
        return this.update(storeId, { logoUrl });
    }
};
exports.ReceiptConfigService = ReceiptConfigService;
exports.ReceiptConfigService = ReceiptConfigService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReceiptConfigService);
//# sourceMappingURL=receipt-config.service.js.map