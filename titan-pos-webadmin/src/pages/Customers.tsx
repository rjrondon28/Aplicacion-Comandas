import { useEffect, useState } from 'react';
import { api } from '../api';

interface Customer {
    id: string; name: string; email?: string; phone?: string;
    loyaltyPoints: number; totalSpent?: number; createdAt?: string;
}

function CustomerModal({ c, onClose, onSaved }: { c?: Customer | null; onClose: () => void; onSaved: () => void }) {
    const [form, setForm] = useState({ name: c?.name ?? '', email: c?.email ?? '', phone: c?.phone ?? '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const set = (k: string) => (e: any) => setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            if (c) await api.patch(`/customers/${c.id}`, form);
            else await api.post('/customers', form);
            onSaved();
        } catch (err: any) {
            const raw = err.response?.data?.message ?? err.message;
            setError(Array.isArray(raw) ? raw.join('\n') : raw ?? 'Error');
        } finally { setLoading(false); }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()} style={{ width: 400 }}>
                <h3 className="modal-title">{c ? 'Editar cliente' : 'Nuevo cliente'}</h3>
                {error && <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12 }}>{error}</div>}
                <form onSubmit={handleSubmit} className="flex-col gap-3">
                    <div className="form-field"><label>Nombre</label><input value={form.name} onChange={set('name')} required /></div>
                    <div className="form-field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} /></div>
                    <div className="form-field"><label>Teléfono</label><input value={form.phone} onChange={set('phone')} placeholder="+58 412..." /></div>
                    <div className="flex gap-2 justify-end mt-2">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState<Customer | null | 'new'>(null);
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState<Customer | null>(null);

    const fetch = (q?: string) => {
        setLoading(true);
        api.get('/customers', { params: q ? { search: q } : {} })
            .then(r => setCustomers(r.data))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetch(); }, []);

    const handleSearch = (v: string) => { setSearch(v); fetch(v); };

    const addPoints = async (c: Customer) => {
        const pts = prompt(`Añadir puntos a ${c.name} (ingresa número):`, '10');
        if (!pts || isNaN(Number(pts))) return;
        await api.patch(`/customers/${c.id}/points`, { points: Number(pts) });
        fetch(search);
    };

    const remove = async (c: Customer) => {
        if (!confirm(`¿Eliminar a ${c.name}?`)) return;
        await api.delete(`/customers/${c.id}`);
        fetch(search);
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">👤 Clientes</h1>
                <div className="flex gap-3">
                    <input placeholder="Buscar cliente..." value={search} onChange={e => handleSearch(e.target.value)} style={{ width: 220 }} />
                    <button className="btn btn-primary" onClick={() => setModal('new')}>+ Nuevo cliente</button>
                </div>
            </div>

            {loading ? <div className="spinner" /> : (
                <div className="card">
                    <table>
                        <thead><tr><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Puntos</th><th>Total gastado</th><th>Acciones</th></tr></thead>
                        <tbody>
                            {customers.map(c => (
                                <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(c)}>
                                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                                    <td className="text-muted text-sm">{c.email ?? '—'}</td>
                                    <td className="text-muted text-sm">{c.phone ?? '—'}</td>
                                    <td>
                                        <span style={{ background: 'rgba(245,158,11,.2)', color: 'var(--warning)', borderRadius: 999, padding: '2px 10px', fontSize: 12, fontWeight: 600 }}>
                                            ⭐ {c.loyaltyPoints ?? 0}
                                        </span>
                                    </td>
                                    <td style={{ color: 'var(--success)', fontWeight: 600 }}>${Number(c.totalSpent ?? 0).toFixed(2)}</td>
                                    <td onClick={e => e.stopPropagation()}>
                                        <div className="flex gap-2">
                                            <button className="btn btn-ghost btn-sm" onClick={() => setModal(c)}>Editar</button>
                                            <button className="btn btn-ghost btn-sm" onClick={() => addPoints(c)}>+ Puntos</button>
                                            <button className="btn btn-danger btn-sm" onClick={() => remove(c)}>Eliminar</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Panel détalle del cliente */}
            {selected && (
                <div className="modal-backdrop" onClick={() => setSelected(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()} style={{ width: 360 }}>
                        <h3 className="modal-title">👤 {selected.name}</h3>
                        <div className="flex-col gap-2">
                            <div className="flex justify-between"><span className="text-muted">Email</span><span>{selected.email ?? '—'}</span></div>
                            <div className="flex justify-between"><span className="text-muted">Teléfono</span><span>{selected.phone ?? '—'}</span></div>
                            <div className="flex justify-between"><span className="text-muted">Puntos lealtad</span><strong style={{ color: 'var(--warning)' }}>⭐ {selected.loyaltyPoints ?? 0}</strong></div>
                            <div className="flex justify-between"><span className="text-muted">Total gastado</span><strong style={{ color: 'var(--success)' }}>${Number(selected.totalSpent ?? 0).toFixed(2)}</strong></div>
                            <div className="flex justify-between"><span className="text-muted">Miembro desde</span><span>{selected.createdAt ? new Date(selected.createdAt).toLocaleDateString('es-VE') : '—'}</span></div>
                        </div>
                        <button className="btn btn-ghost w-full mt-4" onClick={() => setSelected(null)}>Cerrar</button>
                    </div>
                </div>
            )}

            {modal && <CustomerModal c={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={() => { setModal(null); fetch(search); }} />}
        </div>
    );
}
