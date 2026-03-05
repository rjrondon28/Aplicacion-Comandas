import { IsEmail, IsOptional, IsString, MinLength, MaxLength, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({ example: 'admin@palpuente.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Admin123!' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    storeId?: string;
}

export class RegisterDto {
    @ApiProperty({ example: 'Juan Pérez' })
    @IsString()
    @MinLength(2)
    name: string;

    @ApiProperty({ example: 'juan@palpuente.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'MiContrasena123!' })
    @IsString()
    @MinLength(8)
    password: string;

    @ApiProperty({ example: "Pal'Puente HOT" })
    @IsString()
    @MinLength(2)
    storeName: string;

    @ApiProperty({ example: '1234', description: 'PIN de 4 dígitos para acceso rápido' })
    @IsString()
    @Matches(/^\d{4}$/, { message: 'El PIN debe ser exactamente 4 dígitos numéricos' })
    pin: string;
}

export class RefreshTokenDto {
    @ApiProperty()
    @IsString()
    refreshToken: string;
}

export class PinLoginDto {
    @ApiProperty({ example: '1234' })
    @IsString()
    pin: string;

    @ApiProperty()
    @IsString()
    storeId: string;
}
