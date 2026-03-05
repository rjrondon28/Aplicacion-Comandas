/**
 * Toast notification system + bell icon panel for the webadmin.
 * Uses NotificationsContext to show sliding toast cards and a dropdown panel.
 */
import { useState } from 'react';
import { useNotifications } from '../context/NotificationsContext';
import type { AppNotification } from '../context/NotificationsContext';

// ── Colores por tipo ──────────────────────────────────────────────────────────
const TYPE_COLORS: Record<string, string> = {
    sale: '#10b981',
    stock: '#f59e0b',
    info: '#3b82f6',
    error: '#ef4444',
};

const TYPE_ICONS: Record<string, string> = {
    sale: '🧾',
    stock: '⚠️',
    info: 'ℹ️',
    error: '❌',
};

// ── Toast individual ──────────────────────────────────────────────────────────
function ToastCard({ n, onDismiss }: { n: AppNotification; onDismiss: () => void }) {
    const color = TYPE_COLORS[n.type] ?? '#64748b';
    return (
        <div style={{
            background: 'var(--surface)', border: `1px solid ${color}40`,
            borderLeft: `4px solid ${color}`, borderRadius: 12, padding: '14px 16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)', minWidth: 320, maxWidth: 380,
            animation: 'slideIn .25s ease',
            position: 'relative',
        }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ fontSize: 20 }}>{TYPE_ICONS[n.type]}</span>
                <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)', marginBottom: 4 }}>{n.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>{n.message}</div>
                </div>
                <button onClick={onDismiss} style={{
                    background: 'none', border: 'none', color: 'var(--text-dim)',
                    cursor: 'pointer', fontSize: 16, padding: '0 2px', lineHeight: 1
                }}>✕</button>
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 8, textAlign: 'right' }}>
                {new Date(n.ts).toLocaleTimeString('es-VE')}
            </div>
        </div>
    );
}

// ── Toast stack (esquina inferior derecha) ────────────────────────────────────
export function ToastStack() {
    const { notifications, dismiss } = useNotifications();
    // Mostrar solo los 4 más recientes
    const visible = notifications.slice(0, 4);

    return (
        <div style={{
            position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
            display: 'flex', flexDirection: 'column-reverse', gap: 10,
        }}>
            {visible.map(n => (
                <ToastCard key={n.id} n={n} onDismiss={() => dismiss(n.id)} />
            ))}
        </div>
    );
}

// ── Bell icon con badge + panel dropdown ─────────────────────────────────────
export function NotificationBell() {
    const { notifications, unreadCount, dismiss, dismissAll, connected } = useNotifications();
    const [open, setOpen] = useState(false);

    return (
        <div style={{ position: 'relative' }}>
            <button
                onClick={() => setOpen(o => !o)}
                style={{
                    background: open ? 'var(--surface2)' : 'var(--surface)',
                    border: '1px solid var(--border)', borderRadius: 10,
                    color: 'var(--text)', cursor: 'pointer', fontSize: 18,
                    padding: '8px 12px', position: 'relative', transition: 'background .15s',
                }}
                title={connected ? 'Conectado al servidor' : 'Sin conexión al servidor'}
            >
                🔔
                {unreadCount > 0 && (
                    <span style={{
                        position: 'absolute', top: 4, right: 4,
                        background: 'var(--primary)', color: '#fff',
                        borderRadius: '50%', fontSize: 10, fontWeight: 700,
                        width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{unreadCount > 9 ? '9+' : unreadCount}</span>
                )}
                {/* Indicador de conexión */}
                <span style={{
                    position: 'absolute', bottom: 4, right: 4,
                    width: 7, height: 7, borderRadius: '50%',
                    background: connected ? '#10b981' : '#ef4444',
                    border: '1px solid var(--surface)',
                }} />
            </button>

            {open && (
                <div style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: 14, width: 380, maxHeight: 480,
                    overflowY: 'auto', boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                    zIndex: 1000,
                }}>
                    {/* Header del panel */}
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 16px', borderBottom: '1px solid var(--border)',
                        position: 'sticky', top: 0, background: 'var(--surface)',
                    }}>
                        <div style={{ fontWeight: 700, fontSize: 14 }}>
                            Notificaciones
                            <span style={{
                                marginLeft: 8, fontSize: 11, fontWeight: 600,
                                color: connected ? '#10b981' : '#ef4444',
                            }}>{connected ? '● En vivo' : '● Desconectado'}</span>
                        </div>
                        {notifications.length > 0 && (
                            <button className="btn btn-ghost btn-sm" onClick={dismissAll}>
                                Limpiar todo
                            </button>
                        )}
                    </div>

                    {/* Lista de notificaciones */}
                    {notifications.length === 0 ? (
                        <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                            Sin notificaciones recientes
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', padding: 8, gap: 6 }}>
                            {notifications.map(n => (
                                <div key={n.id} style={{
                                    background: 'var(--surface2)', borderRadius: 10,
                                    borderLeft: `3px solid ${TYPE_COLORS[n.type] ?? '#64748b'}`,
                                    padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'flex-start',
                                }}>
                                    <span>{TYPE_ICONS[n.type]}</span>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, fontSize: 13 }}>{n.title}</div>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{n.message}</div>
                                        <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 4 }}>
                                            {new Date(n.ts).toLocaleTimeString('es-VE')}
                                        </div>
                                    </div>
                                    <button onClick={() => dismiss(n.id)} style={{
                                        background: 'none', border: 'none', color: 'var(--text-dim)',
                                        cursor: 'pointer', fontSize: 14,
                                    }}>✕</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
