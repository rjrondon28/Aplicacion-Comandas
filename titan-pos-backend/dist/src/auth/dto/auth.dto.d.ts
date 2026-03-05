export declare class LoginDto {
    email: string;
    password: string;
    storeId?: string;
}
export declare class RegisterDto {
    name: string;
    email: string;
    password: string;
    storeName: string;
    pin: string;
}
export declare class RefreshTokenDto {
    refreshToken: string;
}
export declare class PinLoginDto {
    pin: string;
    storeId: string;
}
