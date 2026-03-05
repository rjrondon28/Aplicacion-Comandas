"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReceiptConfigController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const receipt_config_service_1 = require("./receipt-config.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
const logoStorage = (0, multer_1.diskStorage)({
    destination: (0, path_1.join)(process.cwd(), 'uploads', 'receipts'),
    filename: (_, file, cb) => cb(null, `logo-${Date.now()}${(0, path_1.extname)(file.originalname)}`),
});
let ReceiptConfigController = class ReceiptConfigController {
    service;
    constructor(service) {
        this.service = service;
    }
    get(storeId) {
        return this.service.getOrCreate(storeId);
    }
    update(storeId, dto) {
        return this.service.update(storeId, dto);
    }
    uploadLogo(storeId, req) {
        const logoUrl = `/uploads/receipts/${req.file.filename}`;
        return this.service.updateLogo(storeId, logoUrl);
    }
};
exports.ReceiptConfigController = ReceiptConfigController;
__decorate([
    (0, common_1.Get)(':storeId'),
    __param(0, (0, common_1.Param)('storeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReceiptConfigController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':storeId'),
    __param(0, (0, common_1.Param)('storeId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, receipt_config_service_1.UpdateReceiptConfigDto]),
    __metadata("design:returntype", void 0)
], ReceiptConfigController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':storeId/logo'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', { storage: logoStorage })),
    __param(0, (0, common_1.Param)('storeId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ReceiptConfigController.prototype, "uploadLogo", null);
exports.ReceiptConfigController = ReceiptConfigController = __decorate([
    (0, swagger_1.ApiTags)('Receipt Config'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('receipt-config'),
    __metadata("design:paramtypes", [receipt_config_service_1.ReceiptConfigService])
], ReceiptConfigController);
//# sourceMappingURL=receipt-config.controller.js.map