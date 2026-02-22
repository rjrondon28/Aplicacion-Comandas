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
exports.StoresService = exports.CreateStoreDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
class CreateStoreDto {
    name;
    address;
    phone;
    email;
    taxNumber;
    currency;
    timezone;
    logoUrl;
    receiptNote;
}
exports.CreateStoreDto = CreateStoreDto;
let StoresService = class StoresService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(dto) {
        return this.prisma.store.create({ data: dto });
    }
    findAll() {
        return this.prisma.store.findMany({
            where: { isActive: true },
            include: { _count: { select: { employees: true } } },
        });
    }
    async findOne(id) {
        const store = await this.prisma.store.findFirst({
            where: { id, isActive: true },
            include: { taxes: true, printers: true },
        });
        if (!store)
            throw new common_1.NotFoundException('Store not found');
        return store;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.store.update({ where: { id }, data: dto });
    }
    async addEmployee(storeId, userId, pin) {
        return this.prisma.storeEmployee.upsert({
            where: { storeId_userId: { storeId, userId } },
            update: { pin },
            create: { storeId, userId, pin },
        });
    }
};
exports.StoresService = StoresService;
exports.StoresService = StoresService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StoresService);
//# sourceMappingURL=stores.service.js.map