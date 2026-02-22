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
exports.EmployeesService = exports.CreateEmployeeDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
class CreateEmployeeDto {
    email;
    name;
    password;
    role;
}
exports.CreateEmployeeDto = CreateEmployeeDto;
let EmployeesService = class EmployeesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.user.findMany({
            where: { isActive: true },
            select: { id: true, name: true, email: true, role: true, createdAt: true, stores: { include: { store: true } } },
        });
    }
    async clockIn(userId) {
        return this.prisma.clockEntry.create({ data: { userId } });
    }
    async clockOut(userId) {
        const open = await this.prisma.clockEntry.findFirst({
            where: { userId, clockOut: null },
            orderBy: { clockIn: 'desc' },
        });
        if (!open)
            return null;
        return this.prisma.clockEntry.update({ where: { id: open.id }, data: { clockOut: new Date() } });
    }
    getClockHistory(userId) {
        return this.prisma.clockEntry.findMany({
            where: { userId },
            orderBy: { clockIn: 'desc' },
            take: 30,
        });
    }
    async deactivate(id) {
        return this.prisma.user.update({ where: { id }, data: { isActive: false } });
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map