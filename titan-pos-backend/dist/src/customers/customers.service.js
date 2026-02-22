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
exports.CustomersService = exports.CreateCustomerDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
class CreateCustomerDto {
    name;
    email;
    phone;
    notes;
}
exports.CreateCustomerDto = CreateCustomerDto;
let CustomersService = class CustomersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(dto) {
        return this.prisma.customer.create({ data: dto });
    }
    findAll(search) {
        return this.prisma.customer.findMany({
            where: {
                deletedAt: null,
                ...(search && {
                    OR: [
                        { name: { contains: search, mode: 'insensitive' } },
                        { email: { contains: search, mode: 'insensitive' } },
                        { phone: { contains: search } },
                    ],
                }),
            },
            orderBy: { name: 'asc' },
        });
    }
    async findOne(id) {
        const c = await this.prisma.customer.findFirst({
            where: { id, deletedAt: null },
            include: {
                receipts: {
                    take: 20,
                    orderBy: { createdAt: 'desc' },
                    include: { lines: true, payments: true },
                },
            },
        });
        if (!c)
            throw new common_1.NotFoundException('Customer not found');
        return c;
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.customer.update({ where: { id }, data: dto });
    }
    async addPoints(id, points) {
        return this.prisma.customer.update({
            where: { id },
            data: { loyaltyPoints: { increment: points } },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.customer.update({ where: { id }, data: { deletedAt: new Date() } });
    }
};
exports.CustomersService = CustomersService;
exports.CustomersService = CustomersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CustomersService);
//# sourceMappingURL=customers.service.js.map