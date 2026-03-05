"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceiptConfigModule = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const receipt_config_service_1 = require("./receipt-config.service");
const receipt_config_controller_1 = require("./receipt-config.controller");
let ReceiptConfigModule = class ReceiptConfigModule {
};
exports.ReceiptConfigModule = ReceiptConfigModule;
exports.ReceiptConfigModule = ReceiptConfigModule = __decorate([
    (0, common_1.Module)({
        imports: [platform_express_1.MulterModule.register({ dest: 'uploads/receipts' })],
        providers: [receipt_config_service_1.ReceiptConfigService],
        controllers: [receipt_config_controller_1.ReceiptConfigController],
        exports: [receipt_config_service_1.ReceiptConfigService],
    })
], ReceiptConfigModule);
//# sourceMappingURL=receipt-config.module.js.map