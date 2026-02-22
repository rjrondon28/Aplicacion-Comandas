import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
    // ── Admin user ────────────────────────────────────────────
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

        // ── Store ─────────────────────────────────────────────
        const store = await prisma.store.create({
            data: {
                name: "Pal'Puente HOT",
                address: 'Dirección principal',
                currency: 'USD',
            },
        });
        console.log('✅ Tienda creada:', store.name);

        // ── Admin como empleado del store con PIN 1234 ─────────
        await prisma.storeEmployee.create({
            data: {
                userId: admin.id,
                storeId: store.id,
                pin: '1234',
            },
        });
        console.log('✅ Admin registrado como empleado con PIN: 1234');

        // ── Cajero de prueba ──────────────────────────────────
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
    } else {
        console.log('ℹ️  El admin ya existe, no se crearon datos.');
    }
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
