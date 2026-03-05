"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const throttler_1 = require("@nestjs/throttler");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./auth/auth.module");
const stores_module_1 = require("./stores/stores.module");
const items_module_1 = require("./items/items.module");
const categories_module_1 = require("./categories/categories.module");
const taxes_module_1 = require("./taxes/taxes.module");
const customers_module_1 = require("./customers/customers.module");
const receipts_module_1 = require("./receipts/receipts.module");
const employees_module_1 = require("./employees/employees.module");
const reports_module_1 = require("./reports/reports.module");
const sync_module_1 = require("./sync/sync.module");
const events_gateway_1 = require("./events/events.gateway");
const receipt_config_module_1 = require("./receipt-config/receipt-config.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            stores_module_1.StoresModule,
            items_module_1.ItemsModule,
            categories_module_1.CategoriesModule,
            taxes_module_1.TaxesModule,
            customers_module_1.CustomersModule,
            receipts_module_1.ReceiptsModule,
            employees_module_1.EmployeesModule,
            reports_module_1.ReportsModule,
            sync_module_1.SyncModule,
            receipt_config_module_1.ReceiptConfigModule,
        ],
        providers: [events_gateway_1.EventsGateway],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map