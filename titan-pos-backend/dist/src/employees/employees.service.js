"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeesService = exports.UpdateRoleDto = exports.CreateEmployeeDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const argon2 = __importStar(require("argon2"));
class CreateEmployeeDto {
    name;
    email;
    password;
    pin;
    storeId;
    role;
}
exports.CreateEmployeeDto = CreateEmployeeDto;
class UpdateRoleDto {
    role;
}
exports.UpdateRoleDto = UpdateRoleDto;
let EmployeesService = class EmployeesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll() {
        return this.prisma.user.findMany({
            where: { isActive: true },
            select: {
                id: true, name: true, email: true, role: true, createdAt: true,
                stores: {
                    include: { store: { select: { id: true, name: true } } },
                    select: { pin: true, storeId: true, store: true },
                },
            },
        });
    }
    async findOne(id) {
        const emp = await this.prisma.user.findUnique({
            where: { id },
            include: { stores: { include: { store: true } } },
        });
        if (!emp)
            throw new common_1.NotFoundException('Empleado no encontrado');
        return emp;
    }
    async create(dto) {
        const hash = await argon2.hash(dto.password);
        return this.prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    passwordHash: hash,
                    role: dto.role ?? client_1.UserRole.CASHIER,
                    isActive: true,
                },
            });
            await tx.storeEmployee.create({
                data: { userId: user.id, storeId: dto.storeId, pin: dto.pin },
            });
            return user;
        });
    }
    async updateRole(id, role) {
        const user = await this.prisma.user.findUnique({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException('Empleado no encontrado');
        return this.prisma.user.update({ where: { id }, data: { role } });
    }
    async updatePin(userId, storeId, newPin) {
        const emp = await this.prisma.storeEmployee.findFirst({
            where: { userId, storeId },
        });
        if (!emp)
            throw new common_1.NotFoundException('Empleado no encontrado en esta tienda');
        return this.prisma.storeEmployee.update({
            where: { id: emp.id },
            data: { pin: newPin },
        });
    }
    async deactivate(id) {
        return this.prisma.user.update({ where: { id }, data: { isActive: false } });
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
        return this.prisma.clockEntry.update({
            where: { id: open.id },
            data: { clockOut: new Date() },
        });
    }
    getClockHistory(userId) {
        return this.prisma.clockEntry.findMany({
            where: { userId },
            orderBy: { clockIn: 'desc' },
            take: 30,
        });
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map