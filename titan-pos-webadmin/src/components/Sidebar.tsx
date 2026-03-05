import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
    { to: '/', icon: '📊', label: 'Dashboard' },
    { to: '/employees', icon: '👥', label: 'Empleados' },
    { to: '/customers', icon: '👤', label: 'Clientes' },
    { to: '/shifts', icon: '⏰', label: 'Turnos' },
    { to: '/items', icon: '🛒', label: 'Artículos' },
    { to: '/categories', icon: '🏷️', label: 'Categorías' },
    { to: '/modifiers', icon: '⚙️', label: 'Modificadores' },
    { to: '/discounts', icon: '💰', label: 'Descuentos' },
    { to: '/reports', icon: '📈', label: 'Reportes' },
    { to: '/receipt-config', icon: '🧾', label: 'Config. Recibo' },
    { to: '/settings', icon: '🔧', label: 'Configuración' },
];

export default function Sidebar() {
    const { user, logout } = useAuth();
    const nav = useNavigate();

    const handleLogout = () => { logout(); nav('/login'); };

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">🔥 Pal'Puente HOT</div>
            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {links.map(l => (
                    <NavLink key={l.to} to={l.to} end={l.to === '/'}
                        className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
                        <span>{l.icon}</span>
                        <span>{l.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '4px 12px', marginBottom: 8 }}>
                    {user?.name ?? 'Cargando...'}
                    <span className="badge badge-owner" style={{ marginLeft: 8 }}>{user?.role}</span>
                </div>
                <button className="nav-item btn w-full" onClick={handleLogout}
                    style={{ color: 'var(--error)', border: 'none', background: 'transparent', cursor: 'pointer' }}>
                    <span>🚪</span><span>Cerrar sesión</span>
                </button>
            </div>
        </aside>
    );
}
