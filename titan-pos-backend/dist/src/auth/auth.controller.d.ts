import { AuthService } from './auth.service';
import { LoginDto, RefreshTokenDto, PinLoginDto, RegisterDto } from './dto/auth.dto';
import { StoresService } from '../stores/stores.service';
export declare class AuthController {
    private authService;
    private storesService;
    constructor(authService: AuthService, storesService: StoresService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
        role: import(".prisma/client").$Enums.UserRole;
    }>;
    getPublicStores(): import(".prisma/client").Prisma.PrismaPromise<({
        _count: {
            employees: number;
        };
    } & {
        id: string;
        email: string | null;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        address: string | null;
        phone: string | null;
        taxNumber: string | null;
        currency: string;
        timezone: string;
        logoUrl: string | null;
        receiptNote: string | null;
    })[]>;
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
    refresh(dto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
        role: import(".prisma/client").$Enums.UserRole;
    }>;
    logout(req: any): Promise<{
        message: string;
    }>;
    me(req: any): any;
}
