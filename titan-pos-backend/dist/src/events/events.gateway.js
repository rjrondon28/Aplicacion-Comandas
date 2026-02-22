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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
let EventsGateway = class EventsGateway {
    server;
    handleConnection(client) {
        console.log(`WS client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        console.log(`WS client disconnected: ${client.id}`);
    }
    handleJoinStore(client, storeId) {
        client.join(`store:${storeId}`);
        return { event: 'joined', data: storeId };
    }
    emitReceiptCreated(storeId, receipt) {
        this.server.to(`store:${storeId}`).emit('receipt-created', receipt);
    }
    emitStockUpdated(storeId, itemId, newStock) {
        this.server.to(`store:${storeId}`).emit('stock-updated', { itemId, newStock });
    }
    emitItemUpdated(storeId, item) {
        this.server.to(`store:${storeId}`).emit('item-updated', item);
    }
};
exports.EventsGateway = EventsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], EventsGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join-store'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], EventsGateway.prototype, "handleJoinStore", null);
exports.EventsGateway = EventsGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: { origin: '*' },
        namespace: '/events',
    })
], EventsGateway);
//# sourceMappingURL=events.gateway.js.map