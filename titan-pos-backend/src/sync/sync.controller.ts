import { Controller, Get, Post, Body, Query, Req, UseGuards } from '@nestjs/common';
import { SyncService } from './sync.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiQuery } from '@nestjs/swagger';

@ApiTags('Sync')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('sync')
export class SyncController {
    constructor(private service: SyncService) { }

    @Get('pull')
    @ApiQuery({ name: 'storeId', required: true })
    @ApiQuery({ name: 'lastPulledAt', required: false, description: 'Unix timestamp ms' })
    pull(
        @Query('storeId') storeId: string,
        @Query('lastPulledAt') lastPulledAt?: string,
    ) {
        return this.service.pull(storeId, lastPulledAt ? Number(lastPulledAt) : null);
    }

    @Post('push')
    @ApiQuery({ name: 'storeId', required: true })
    push(
        @Query('storeId') storeId: string,
        @Body() changes: any,
        @Req() req: any,
    ) {
        return this.service.push(storeId, changes, req.user.sub);
    }
}
