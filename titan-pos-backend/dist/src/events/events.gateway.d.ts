import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinStore(client: Socket, storeId: string): {
        event: string;
        data: string;
    };
    emitReceiptCreated(storeId: string, receipt: any): void;
    emitStockUpdated(storeId: string, itemId: string, newStock: number): void;
    emitItemUpdated(storeId: string, item: any): void;
}
