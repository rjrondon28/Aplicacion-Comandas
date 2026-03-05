import { useEffect, useState } from 'react';
import { api } from '../api';

interface Category { id: string; name: string; color?: string; itemCount?: number; }

function CatModal({ cat, onClose, onSaved }: { cat?: Category | null; onClose: () => void; onSaved: () => void }) {
    const [form, setForm] = useState({ name: cat?.name ?? '', color: cat?.color ?? '#e8380d' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            if (cat) await api.patch(`/categories/${cat.id}`, form);
            else await api.post('/categories', form);
            onSaved();
        } catch (err: any) {
            const raw = err.response?.data?.message; setError(Array.isArray(raw) ? raw.join('\n') : raw ?? 'Error');
        } finally { setLoading(false); }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()} style={{ width: 360 }}>
                <h3 className="modal-title">{cat ? 'Editar categoría' : 'Nueva categoría'}</h3>
                {error && <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12 }}>{error}</div>}
                <form onSubmit={handleSubmit} className="flex-col gap-3">
                    <div className="form-field"><label>Nombre</label><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></div>
                    <div className="form-field">
                        <label>Color</label>
                        <div className="flex gap-2 items-center">
                            <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} style={{ width: 48, height: 36, padding: 2, cursor: 'pointer' }} />
                            <input value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} style={{ fontFamily: 'monospace' }} />
                        </div>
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

export default function CategoriesPage() {
    const [cats, setCats] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState<Category | null | 'new'>(null);

    const fetch = () => { setLoading(true); api.get('/categories').then(r => setCats(r.data)).finally(() => setLoading(false)); };
    useEffect(() => { fetch(); }, []);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">🏷️ Categorías</h1>
                <button className="btn btn-primary" onClick={() => setModal('new')}>+ Nueva categoría</button>
            </div>
            {loading ? <div className="spinner" /> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 16 }}>
                    {cats.map(c => (
                        <div key={c.id} className="card" style={{ borderLeft: `4px solid ${c.color ?? '#e8380d'}` }}>
                            <div style={{ fontWeight: 700, fontSize: 16 }}>{c.name}</div>
                            <div className="text-muted text-sm mt-1">{c.itemCount ?? 0} artículos</div>
                            <button className="btn btn-ghost btn-sm mt-2" onClick={() => setModal(c)}>Editar</button>
                        </div>
                    ))}
                </div>
            )}
            {modal && <CatModal cat={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={() => { setModal(null); fetch(); }} />}
        </div>
    );
}
