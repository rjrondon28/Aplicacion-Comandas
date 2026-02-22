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
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const argon2 = __importStar(require("argon2"));
const prisma = new client_1.PrismaClient();
async function main() {
    const adminEmail = 'admin@palpuente.com';
    const adminPassword = 'Admin123!';
    const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
    if (!existing) {
        const hash = await argon2.hash(adminPassword);
        const admin = await prisma.user.create({
            data: {
                email: adminEmail,
                passwordHash: hash,
                name: 'Administrador',
                role: 'OWNER',
                isActive: true,
            },
        });
        console.log('✅ Admin creado:', admin.email);
        const store = await prisma.store.create({
            data: {
                name: "Pal'Puente HOT",
                address: 'Dirección principal',
                currency: 'USD',
            },
        });
        console.log('✅ Tienda creada:', store.name);
        await prisma.storeEmployee.create({
            data: {
                userId: admin.id,
                storeId: store.id,
                pin: '1234',
            },
        });
        console.log('✅ Admin registrado como empleado con PIN: 1234');
        const cashierHash = await argon2.hash('Cajero123!');
        const cashier = await prisma.user.create({
            data: {
                email: 'cajero@palpuente.com',
                passwordHash: cashierHash,
                name: 'Cajero Principal',
                role: 'CASHIER',
                isActive: true,
            },
        });
        await prisma.storeEmployee.create({
            data: {
                userId: cashier.id,
                storeId: store.id,
                pin: '4321',
            },
        });
        console.log('✅ Cajero creado con PIN: 4321');
    }
    else {
        console.log('ℹ️  El admin ya existe, no se crearon datos.');
    }
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map