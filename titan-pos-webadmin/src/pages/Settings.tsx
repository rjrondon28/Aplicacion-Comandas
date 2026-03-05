import { useEffect, useState } from 'react';
import { api } from '../api';

interface Store { id: string; name: string; currency: string; taxRate?: number; address?: string; phone?: string; receiptNote?: string; }

export default function SettingsPage() {
    const [store, setStore] = useState<Store | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        api.get('/auth/stores').then(r => {
            const stores = Array.isArray(r.data) ? r.data : [];
            if (stores[0]) setStore(stores[0]);
        }).finally(() => setLoading(false));
    }, []);

    const set = (k: keyof Store) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setStore(s => s ? { ...s, [k]: e.target.value } : s);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!store) return;
        setSaving(true);
        try {
            await api.patch(`/stores/${store.id}`, {
                name: store.name, currency: store.currency,
                taxRate: parseFloat(store.taxRate?.toString() ?? '0') || 0,
                address: store.address, phone: store.phone, receiptNote: store.receiptNote,
            });
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
        } finally { setSaving(false); }
    };

    if (loading) return <div className="spinner" />;
    if (!store) return <p style={{ color: 'var(--text-muted)' }}>No se encontró información de la tienda.</p>;

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">🔧 Configuración de la tienda</h1>
                {saved && <span style={{ color: 'var(--success)', fontWeight: 600 }}>✅ Guardado correctamente</span>}
            </div>
            <div className="card" style={{ maxWidth: 600 }}>
                <form onSubmit={handleSave} className="flex-col gap-3">
                    <div className="form-field"><label>Nombre de la tienda</label><input value={store.name} onChange={set('name')} required /></div>
                    <div className="form-field"><label>Moneda</label>
                        <input value={store.currency} onChange={set('currency')} placeholder="USD" />
                    </div>
                    <div className="form-field"><label>Impuesto (%)</label>
                        <input type="number" step="0.01" value={store.taxRate ?? 0} onChange={set('taxRate')} min="0" max="100" />
                    </div>
                    <div className="form-field"><label>Dirección</label><input value={store.address ?? ''} onChange={set('address')} placeholder="Av. Principal..." /></div>
                    <div className="form-field"><label>Teléfono</label><input value={store.phone ?? ''} onChange={set('phone')} placeholder="+58 412..." /></div>
                    <div className="form-field">
                        <label>Nota en el recibo</label>
                        <input value={store.receiptNote ?? ''} onChange={set('receiptNote')} placeholder="¡Gracias por tu preferencia!" />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={saving} style={{ marginTop: 8 }}>
                        {saving ? 'Guardando...' : '💾 Guardar cambios'}
                    </button>
                </form>
            </div>
        </div>
    );
}
