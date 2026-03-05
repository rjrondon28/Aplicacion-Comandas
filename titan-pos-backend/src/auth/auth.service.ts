import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, PinLoginDto } from './dto/auth.dto';
import * as argon2 from 'argon2';
import { ConfigService } from '@nestjs/config';
import { UserRole } from '@prisma/client';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwt: JwtService,
        private config: ConfigService,
    ) { }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (!user || !user.isActive) throw new UnauthorizedException('Invalid credentials');

        const valid = await argon2.verify(user.passwordHash, dto.password);
        if (!valid) throw new UnauthorizedException('Invalid credentials');

        return this.generateTokens(user.id, user.email, user.role);
    }

    async pinLogin(dto: PinLoginDto) {
        const storeEmployee = await this.prisma.storeEmployee.findFirst({
            where: { storeId: dto.storeId, pin: dto.pin },
            include: { user: true },
        });
        if (!storeEmployee || !storeEmployee.user.isActive) {
            throw new UnauthorizedException('Invalid PIN');
        }
        return this.generateTokens(
            storeEmployee.user.id,
            storeEmployee.user.email,
            storeEmployee.user.role,
        );
    }

    async refresh(refreshToken: string) {
        const stored = await this.prisma.refreshToken.findUnique({
            where: { token: refreshToken },
            include: { user: true },
        });
        if (!stored || stored.expiresAt < new Date()) {
            throw new UnauthorizedException('Token expired or invalid');
        }
        await this.prisma.refreshToken.delete({ where: { token: refreshToken } });
        return this.generateTokens(stored.user.id, stored.user.email, stored.user.role);
    }

    async logout(userId: string) {
        await this.prisma.refreshToken.deleteMany({ where: { userId } });
        return { message: 'Logged out successfully' };
    }

    async register(email: string, password: string, name: string, storeName: string, pin: string) {
        const existing = await this.prisma.user.findUnique({ where: { email } });
        if (existing) throw new ConflictException('Este email ya está en uso');

        const hash = await argon2.hash(password);

        // Transacción: crear usuario + tienda + empleado a la vez
        const { user } = await this.prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: { email, passwordHash: hash, name, role: UserRole.OWNER, isActive: true },
            });
            const store = await tx.store.create({
                data: { name: storeName, currency: 'USD' },
            });
            await tx.storeEmployee.create({
                data: { userId: user.id, storeId: store.id, pin },
            });
            return { user, store };
        });

        return this.generateTokens(user.id, user.email, user.role);
    }

    private async generateTokens(userId: string, email: string, role: UserRole) {
        const payload = { sub: userId, email, role };

        const accessToken = this.jwt.sign(payload, {
            secret: this.config.get('JWT_SECRET'),
            expiresIn: this.config.get('JWT_EXPIRES_IN'),
        });

        const refreshToken = this.jwt.sign(payload, {
            secret: this.config.get('JWT_REFRESH_SECRET'),
            expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN'),
        });

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        await this.prisma.refreshToken.create({
            data: { token: refreshToken, userId, expiresAt },
        });

        return { accessToken, refreshToken, role };
    }
}
