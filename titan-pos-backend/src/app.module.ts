import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { StoresModule } from './stores/stores.module';
import { ItemsModule } from './items/items.module';
import { CategoriesModule } from './categories/categories.module';
import { TaxesModule } from './taxes/taxes.module';
import { CustomersModule } from './customers/customers.module';
import { ReceiptsModule } from './receipts/receipts.module';
import { EmployeesModule } from './employees/employees.module';
import { ReportsModule } from './reports/reports.module';
import { SyncModule } from './sync/sync.module';
import { EventsGateway } from './events/events.gateway';
import { ReceiptConfigModule } from './receipt-config/receipt-config.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    PrismaModule,
    AuthModule,
    StoresModule,
    ItemsModule,
    CategoriesModule,
    TaxesModule,
    CustomersModule,
    ReceiptsModule,
    EmployeesModule,
    ReportsModule,
    SyncModule,
    ReceiptConfigModule,
  ],
  providers: [EventsGateway],
})
export class AppModule { }
