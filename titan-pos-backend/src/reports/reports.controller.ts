import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiQuery } from '@nestjs/swagger';

const commonQuery = [
    { name: 'storeId', required: true },
    { name: 'from', required: false },
    { name: 'to', required: false },
];

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
    constructor(private service: ReportsService) { }

    @Get('by-item')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byItem(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byItem(s, f, t); }

    @Get('by-category')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byCategory(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byCategory(s, f, t); }

    @Get('by-modifier')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byModifier(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byModifier(s, f, t); }

    @Get('by-employee')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byEmployee(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byEmployee(s, f, t); }

    @Get('by-payment-type')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byPaymentType(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byPaymentType(s, f, t); }

    @Get('by-tax')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byTax(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byTax(s, f, t); }

    @Get('by-discount')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    byDiscount(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.byDiscount(s, f, t); }

    @Get('receipts-summary')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    receiptsSummary(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.receiptsSummary(s, f, t); }

    @Get('cash-register')
    @ApiQuery({ name: 'storeId', required: true }) @ApiQuery({ name: 'from', required: false }) @ApiQuery({ name: 'to', required: false })
    cashRegister(@Query('storeId') s: string, @Query('from') f?: string, @Query('to') t?: string) { return this.service.cashRegister(s, f, t); }

    @Get('dashboard')
    @ApiQuery({ name: 'storeId', required: true })
    dashboard(@Query('storeId') s: string) { return this.service.dashboard(s); }
}
