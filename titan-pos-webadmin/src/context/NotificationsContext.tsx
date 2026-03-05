/**
 * NotificationsContext
 * Conecta al WebSocket del backend (/events), se une a la sala de la tienda,
 * y emite toasts en tiempo real cuando llega un evento `receipt-created`.
 */
import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { API_URL } from '../api';
import { useAuth } from './AuthContext';

// ── Tipos ────────────────────────────────────────────────────────────────────
export type NotifType = 'sale' | 'stock' | 'info' | 'error';
export interface AppNotification {
    id: string;
    type: NotifType;
    title: string;
    message: string;
    ts: number;
}

interface NotifCtx {
    notifications: AppNotification[];
    unreadCount: number;
    dismiss: (id: string) => void;
    dismissAll: () => void;
    connected: boolean;
}

const Ctx = createContext<NotifCtx>({
    notifications: [], unreadCount: 0,
    dismiss: () => { }, dismissAll: () => { }, connected: false,
});

// ── Provider ─────────────────────────────────────────────────────────────────
export function NotificationsProvider({ children, storeId }: { children: ReactNode; storeId?: string }) {
    const { token } = useAuth();
    const [notifications, setNotifications] = useState<AppNotification[]>([]);
    const [connected, setConnected] = useState(false);
    const socketRef = useRef<Socket | null>(null);

    const push = useCallback((n: Omit<AppNotification, 'id' | 'ts'>) => {
        const full: AppNotification = { ...n, id: crypto.randomUUID(), ts: Date.now() };
        setNotifications(prev => [full, ...prev].slice(0, 50)); // max 50 notifs

        // Auto-dismiss después de 6s
        setTimeout(() => {
            setNotifications(prev => prev.filter(x => x.id !== full.id));
        }, 6000);
    }, []);

    useEffect(() => {
        if (!token || !storeId) return;

        // Conectar al namespace /events
        const WS_URL = API_URL.replace('/api/v1', '');
        const socket = io(`${WS_URL}/events`, {
            auth: { token },
            transports: ['websocket'],
        });
        socketRef.current = socket;

        socket.on('connect', () => {
            setConnected(true);
            socket.emit('join-store', storeId);
        });

        socket.on('disconnect', () => setConnected(false));

        socket.on('connect_error', () => setConnected(false));

        // Nueva venta
        socket.on('receipt-created', (data: any) => {
            push({
                type: 'sale',
                title: '🧾 Nueva venta',
                message: `${data.employee ?? 'Empleado'} · ${data.itemCount ?? 0} ítem(s) · $${Number(data.total ?? 0).toFixed(2)} · ${data.paymentType ?? ''}`,
            });
        });

        // Stock bajo
        socket.on('stock-updated', (data: any) => {
            if (data.newStock !== undefined && data.newStock <= 5) {
                push({
                    type: 'stock',
                    title: '⚠️ Stock bajo',
                    message: `Artículo ${data.itemId} tiene solo ${data.newStock} unidades`,
                });
            }
        });

        return () => {
            socket.disconnect();
            socketRef.current = null;
            setConnected(false);
        };
    }, [token, storeId, push]);

    const dismiss = useCallback((id: string) =>
        setNotifications(p => p.filter(n => n.id !== id)), []);

    const dismissAll = useCallback(() => setNotifications([]), []);

    return (
        <Ctx.Provider value={{ notifications, unreadCount: notifications.length, dismiss, dismissAll, connected }}>
            {children}
        </Ctx.Provider>
    );
}

export const useNotifications = () => useContext(Ctx);
