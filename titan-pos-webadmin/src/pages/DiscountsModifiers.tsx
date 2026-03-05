import { useEffect, useState } from 'react';
import { api } from '../api';

interface Discount { id: string; name: string; type: 'PERCENTAGE' | 'FIXED'; value: number; isActive?: boolean; }
interface Modifier { id: string; name: string; options?: any[]; }

// ── Discounts ────────────────────────────────────────────────────────────────

function DiscountModal({ d, onClose, onSaved }: { d?: Discount | null; onClose: () => void; onSaved: () => void }) {
    const [form, setForm] = useState({ name: d?.name ?? '', type: d?.type ?? 'PERCENTAGE', value: d?.value?.toString() ?? '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const set = (k: string) => (e: any) => setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            const body = { ...form, value: parseFloat(form.value) };
            if (d) await api.patch(`/discounts/${d.id}`, body);
            else await api.post('/discounts', body);
            onSaved();
        } catch (err: any) {
            const raw = err.response?.data?.message; setError(Array.isArray(raw) ? raw.join('\n') : raw ?? 'Error');
        } finally { setLoading(false); }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()} style={{ width: 380 }}>
                <h3 className="modal-title">{d ? 'Editar descuento' : 'Nuevo descuento'}</h3>
                {error && <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12 }}>{error}</div>}
                <form onSubmit={handleSubmit} className="flex-col gap-3">
                    <div className="form-field"><label>Nombre</label><input value={form.name} onChange={set('name')} required /></div>
                    <div className="form-field">
                        <label>Tipo</label>
                        <select value={form.type} onChange={set('type')}>
                            <option value="PERCENTAGE">Porcentaje (%)</option>
                            <option value="FIXED">Monto fijo ($)</option>
                        </select>
                    </div>
                    <div className="form-field">
                        <label>Valor {form.type === 'PERCENTAGE' ? '(%)' : '($)'}</label>
                        <input type="number" step="0.01" value={form.value} onChange={set('value')} required min="0" max={form.type === 'PERCENTAGE' ? '100' : undefined} />
                    </div>
                    <div className="flex gap-2 justify-end mt-2">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export function DiscountsPage() {
    const [discounts, setDiscounts] = useState<Discount[]>([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState<Discount | null | 'new'>(null);

    const fetch = () => { setLoading(true); api.get('/discounts').then(r => setDiscounts(r.data)).finally(() => setLoading(false)); };
    useEffect(() => { fetch(); }, []);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">💰 Descuentos</h1>
                <button className="btn btn-primary" onClick={() => setModal('new')}>+ Nuevo descuento</button>
            </div>
            {loading ? <div className="spinner" /> : (
                <div className="card">
                    <table>
                        <thead><tr><th>Nombre</th><th>Tipo</th><th>Valor</th><th>Acciones</th></tr></thead>
                        <tbody>
                            {discounts.map(d => (
                                <tr key={d.id}>
                                    <td style={{ fontWeight: 600 }}>{d.name}</td>
                                    <td><span className="badge badge-cashier">{d.type === 'PERCENTAGE' ? 'Porcentaje' : 'Fijo'}</span></td>
                                    <td style={{ color: 'var(--success)', fontWeight: 700 }}>
                                        {d.type === 'PERCENTAGE' ? `${d.value}%` : `$${d.value?.toFixed(2)}`}
                                    </td>
                                    <td><button className="btn btn-ghost btn-sm" onClick={() => setModal(d)}>Editar</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {modal && <DiscountModal d={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={() => { setModal(null); fetch(); }} />}
        </div>
    );
}

// ── Modifiers ────────────────────────────────────────────────────────────────

interface ModOption { id?: string; name: string; priceAdjustment?: number; }

function ModifierModal({ m, onClose, onSaved }: { m?: Modifier | null; onClose: () => void; onSaved: () => void }) {
    const [name, setName] = useState(m?.name ?? '');
    const [options, setOptions] = useState<ModOption[]>(m?.options ?? [{ name: '', priceAdjustment: 0 }]);
    const [loading, setLoading] = useState(false);

    const addOption = () => setOptions(o => [...o, { name: '', priceAdjustment: 0 }]);
    const setOpt = (i: number, k: string, v: string) => setOptions(o => o.map((x, j) => j === i ? { ...x, [k]: k === 'priceAdjustment' ? parseFloat(v) : v } : x));
    const removeOpt = (i: number) => setOptions(o => o.filter((_, j) => j !== i));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setLoading(true);
        try {
            const body = { name, options };
            if (m) await api.patch(`/modifiers/${m.id}`, body);
            else await api.post('/modifiers', body);
            onSaved();
        } finally { setLoading(false); }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">{m ? 'Editar modificador' : 'Nuevo modificador'}</h3>
                <form onSubmit={handleSubmit} className="flex-col gap-3">
                    <div className="form-field"><label>Nombre del modificador</label><input value={name} onChange={e => setName(e.target.value)} required placeholder="Ej: Tamaño, Extras..." /></div>
                    <div>
                        <label className="text-sm text-muted" style={{ display: 'block', marginBottom: 8 }}>Opciones</label>
                        {options.map((o, i) => (
                            <div key={i} className="flex gap-2 items-center mb-2">
                                <input value={o.name} onChange={e => setOpt(i, 'name', e.target.value)} placeholder="Opción..." style={{ flex: 2 }} required />
                                <input type="number" step="0.01" value={o.priceAdjustment ?? 0} onChange={e => setOpt(i, 'priceAdjustment', e.target.value)} placeholder="+ precio" style={{ flex: 1 }} />
                                {options.length > 1 && <button type="button" className="btn btn-danger btn-sm" onClick={() => removeOpt(i)}>✕</button>}
                            </div>
                        ))}
                        <button type="button" className="btn btn-ghost btn-sm" onClick={addOption}>+ Opción</button>
                    </div>
                    <div className="flex gap-2 justify-end mt-2">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export function ModifiersPage() {
    const [modifiers, setModifiers] = useState<Modifier[]>([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState<Modifier | null | 'new'>(null);

    const fetch = () => { setLoading(true); api.get('/modifiers').then(r => setModifiers(r.data)).finally(() => setLoading(false)); };
    useEffect(() => { fetch(); }, []);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">⚙️ Modificadores</h1>
                <button className="btn btn-primary" onClick={() => setModal('new')}>+ Nuevo modificador</button>
            </div>
            {loading ? <div className="spinner" /> : (
                <div className="card">
                    <table>
                        <thead><tr><th>Nombre</th><th>Opciones</th><th>Acciones</th></tr></thead>
                        <tbody>
                            {modifiers.map(m => (
                                <tr key={m.id}>
                                    <td style={{ fontWeight: 600 }}>{m.name}</td>
                                    <td className="text-muted text-sm">{m.options?.map((o: any) => o.name).join(', ') ?? '—'}</td>
                                    <td><button className="btn btn-ghost btn-sm" onClick={() => setModal(m)}>Editar</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {modal && <ModifierModal m={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={() => { setModal(null); fetch(); }} />}
        </div>
    );
}
