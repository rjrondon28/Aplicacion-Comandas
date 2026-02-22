import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
    cors: { origin: '*' },
    namespace: '/events',
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server;

    handleConnection(client: Socket) {
        console.log(`WS client connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) {
        console.log(`WS client disconnected: ${client.id}`);
    }

    @SubscribeMessage('join-store')
    handleJoinStore(client: Socket, storeId: string) {
        client.join(`store:${storeId}`);
        return { event: 'joined', data: storeId };
    }

    // Emit events to all devices in a store
    emitReceiptCreated(storeId: string, receipt: any) {
        this.server.to(`store:${storeId}`).emit('receipt-created', receipt);
    }

    emitStockUpdated(storeId: string, itemId: string, newStock: number) {
        this.server.to(`store:${storeId}`).emit('stock-updated', { itemId, newStock });
    }

    emitItemUpdated(storeId: string, item: any) {
        this.server.to(`store:${storeId}`).emit('item-updated', item);
    }
}
