import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@prisma/client';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) =>
    (target: any, key?: string, descriptor?: any) => {
        Reflect.defineMetadata(ROLES_KEY, roles, descriptor?.value ?? target);
        return descriptor ?? target;
    };

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const required = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (!required || required.length === 0) return true;

        const { user } = context.switchToHttp().getRequest();
        if (!user) throw new ForbiddenException('No autenticado');
        if (!required.includes(user.role)) {
            throw new ForbiddenException(
                `Requiere rol: ${required.join(' o ')}. Tu rol es: ${user.role}`
            );
        }
        return true;
    }
}
