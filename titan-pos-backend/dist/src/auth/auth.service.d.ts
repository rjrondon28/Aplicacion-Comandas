import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, PinLoginDto } from './dto/auth.dto';
import { ConfigService } from '@nestjs/config';
import { UserRole } from '@prisma/client';
export declare class AuthService {
    private prisma;
    private jwt;
    private config;
    constructor(prisma: PrismaService, jwt: JwtService, config: ConfigService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        role: import(".prisma/client").$Enums.UserRole;
    }>;
    pinLogin(dto: PinLoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        role: import(".prisma/client").$Enums.UserRole;
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
        role: import(".prisma/client").$Enums.UserRole;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    register(email: string, password: string, name: string, role?: UserRole): Promise<{
        accessToken: string;
        refreshToken: string;
        role: import(".prisma/client").$Enums.UserRole;
    }>;
    private generateTokens;
}
