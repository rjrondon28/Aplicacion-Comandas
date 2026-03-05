import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

// ── Tipos ─────────────────────────────────────────────────────────────────────
interface Section {
    key: string;
    label: string;
    enabled: boolean;
}

interface ReceiptConfig {
    sections: Section[];
    headerTitle: string;
    footerText: string;
    logoUrl: string;
}

// ── Secciones no reordenables (siempre fijas) ─────────────────────────────────
const FIXED_KEYS = new Set(['orderItems']); // el bloque de artículos siempre existe

// ── Componente principal ───────────────────────────────────────────────────────
export default function ReceiptConfigPage() {
    const { user } = useAuth();
    const storeId = user?.storeId;

    const [sections, setSections] = useState<Section[]>([]);
    const [headerTitle, setHeaderTitle] = useState('');
    const [footerText, setFooterText] = useState('');
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState('');
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!storeId) return;
        api.get(`/receipt-config/${storeId}`)
            .then(r => {
                const cfg: ReceiptConfig = r.data;
                setSections(cfg.sections ?? []);
                setHeaderTitle(cfg.headerTitle ?? '');
                setFooterText(cfg.footerText ?? '');
                setLogoPreview(cfg.logoUrl ?? '');
            })
            .finally(() => setLoading(false));
    }, [storeId]);

    const move = (idx: number, dir: -1 | 1) => {
        const next = [...sections];
        const target = idx + dir;
        if (target < 0 || target >= next.length) return;
        [next[idx], next[target]] = [next[target], next[idx]];
        setSections(next);
    };

    const toggle = (key: string) =>
        setSections(prev => prev.map(s => s.key === key ? { ...s, enabled: !s.enabled } : s));

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]; if (!f) return;
        setLogoFile(f);
        setLogoPreview(URL.createObjectURL(f));
    };

    const save = async () => {
        if (!storeId) return;
        setSaving(true); setSaved(false);
        try {
            // 1. Logo si cambió
            if (logoFile) {
                const fd = new FormData();
                fd.append('file', logoFile);
                await api.patch(`/receipt-config/${storeId}/logo`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
                setLogoFile(null);
            }
            // 2. Configuración de secciones y textos
            await api.patch(`/receipt-config/${storeId}`, { sections, headerTitle, footerText });
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (e) { console.error(e); }
        finally { setSaving(false); }
    };

    if (!storeId) return <p style={{ color: 'var(--text-muted)', padding: 40 }}>Inicia sesión para ver la configuración.</p>;
    if (loading) return <div className="spinner" />;

    // ── Preview del recibo ────────────────────────────────────────────────────
    const enabledSections = sections.filter(s => s.enabled);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">🧾 Configuración de Recibos</h1>
                <button className="btn btn-primary" onClick={save} disabled={saving}>
                    {saving ? 'Guardando...' : saved ? '✅ Guardado' : '💾 Guardar cambios'}
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>

                {/* ── Panel izquierdo: configuración ── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                    {/* Logo */}
                    <div className="card">
                        <h3 style={{ marginBottom: 16, fontWeight: 700, color: 'var(--text-primary)' }}>🖼️ Logo del recibo</h3>
                        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                            {logoPreview ? (
                                <div style={{ position: 'relative' }}>
                                    <img src={logoPreview} alt="logo" style={{ width: 96, height: 96, objectFit: 'contain', borderRadius: 12, border: '2px solid var(--border)', backgroundColor: '#fff' }} />
                                    <button onClick={() => { setLogoPreview(''); setLogoFile(null); }}
                                        style={{ position: 'absolute', top: -8, right: -8, background: 'var(--error)', border: 'none', color: '#fff', borderRadius: '50%', width: 22, height: 22, cursor: 'pointer', fontSize: 12 }}>✕</button>
                                </div>
                            ) : (
                                <div style={{ width: 96, height: 96, borderRadius: 12, border: '2px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 28 }}>🖼️</div>
                            )}
                            <div>
                                <p className="text-sm text-muted mb-2">El logo aparece en la parte superior del recibo (PNG/JPG recomendado, fondo blanco o transparente).</p>
                                <input type="file" accept="image/*" onChange={handleLogoChange} />
                            </div>
                        </div>
                    </div>

                    {/* Textos */}
                    <div className="card">
                        <h3 style={{ marginBottom: 16, fontWeight: 700, color: 'var(--text-primary)' }}>✏️ Textos del recibo</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <div className="form-field">
                                <label>Nombre en el encabezado</label>
                                <input value={headerTitle} onChange={e => setHeaderTitle(e.target.value)} placeholder="Nombre de tu tienda (opcional)" />
                                <span className="text-sm text-muted">Si está vacío usa el nombre de la tienda.</span>
                            </div>
                            <div className="form-field">
                                <label>Texto del pie de recibo</label>
                                <input value={footerText} onChange={e => setFooterText(e.target.value)} placeholder="¡Gracias por su visita! 🔥" />
                            </div>
                        </div>
                    </div>

                    {/* Secciones reordenables */}
                    <div className="card">
                        <h3 style={{ marginBottom: 4, fontWeight: 700, color: 'var(--text-primary)' }}>📋 Secciones del recibo</h3>
                        <p className="text-sm text-muted mb-4">Usa las flechas para reordenar. Activa/desactiva cada sección con el toggle.</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {sections.map((s, i) => {
                                const isDivider = s.key.startsWith('divider');
                                const isFixed = FIXED_KEYS.has(s.key);
                                return (
                                    <div key={s.key} style={{
                                        display: 'flex', alignItems: 'center', gap: 12,
                                        padding: '10px 14px',
                                        borderRadius: 10,
                                        border: `1.5px solid ${s.enabled ? 'var(--primary)' : 'var(--border)'}`,
                                        background: isDivider ? 'var(--surface2)' : s.enabled ? 'rgba(232,56,13,.06)' : 'transparent',
                                        opacity: s.enabled ? 1 : 0.55,
                                        transition: 'all .15s',
                                    }}>
                                        {/* Drag handle */}
                                        <span style={{ color: 'var(--text-muted)', fontSize: 18, cursor: 'default' }}>☰</span>

                                        {/* Toggle */}
                                        <label style={{ position: 'relative', display: 'inline-block', width: 40, height: 22, flexShrink: 0 }}>
                                            <input type="checkbox" checked={s.enabled} disabled={isFixed} onChange={() => toggle(s.key)}
                                                style={{ opacity: 0, width: 0, height: 0 }} />
                                            <span style={{
                                                position: 'absolute', inset: 0, borderRadius: 22, cursor: isFixed ? 'not-allowed' : 'pointer',
                                                background: s.enabled ? 'var(--primary)' : 'var(--border)', transition: '.2s',
                                            }}>
                                                <span style={{
                                                    position: 'absolute', top: 3, left: s.enabled ? 20 : 3,
                                                    width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: '.2s',
                                                }} />
                                            </span>
                                        </label>

                                        <span style={{ flex: 1, fontSize: 14, color: isDivider ? 'var(--text-muted)' : 'var(--text-primary)', fontStyle: isDivider ? 'italic' : 'normal' }}>
                                            {s.label}
                                            {isFixed && <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 6 }}>(siempre visible)</span>}
                                        </span>

                                        {/* Botones de orden */}
                                        <div style={{ display: 'flex', gap: 4 }}>
                                            <button onClick={() => move(i, -1)} disabled={i === 0}
                                                style={{ background: 'none', border: 'none', cursor: i === 0 ? 'not-allowed' : 'pointer', color: 'var(--text-muted)', fontSize: 16, padding: '2px 6px' }}>▲</button>
                                            <button onClick={() => move(i, 1)} disabled={i === sections.length - 1}
                                                style={{ background: 'none', border: 'none', cursor: i === sections.length - 1 ? 'not-allowed' : 'pointer', color: 'var(--text-muted)', fontSize: 16, padding: '2px 6px' }}>▼</button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ── Panel derecho: preview del recibo ── */}
                <div style={{ position: 'sticky', top: 20 }}>
                    <div className="card" style={{ fontFamily: 'monospace', fontSize: 12, lineHeight: 1.6 }}>
                        <h3 style={{ marginBottom: 12, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'inherit' }}>👁️ Vista previa</h3>
                        <div style={{
                            background: '#fff', color: '#111', padding: '16px 12px',
                            borderRadius: 8, border: '1px solid #e0e0e0',
                            maxHeight: 520, overflowY: 'auto',
                        }}>
                            {enabledSections.map(s => (
                                <div key={s.key} style={{ marginBottom: 4 }}>
                                    {s.key === 'logo' && <div style={{ textAlign: 'center', marginBottom: 4 }}>{logoPreview ? <img src={logoPreview} alt="logo" style={{ maxWidth: 120, maxHeight: 60, objectFit: 'contain' }} /> : '[LOGO]'}</div>}
                                    {s.key === 'storeName' && <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 14 }}>{headerTitle || 'NOMBRE DE TIENDA'}</div>}
                                    {s.key === 'storeAddress' && <div style={{ textAlign: 'center', color: '#555' }}>Dirección de la tienda</div>}
                                    {s.key === 'storePhone' && <div style={{ textAlign: 'center', color: '#555' }}>Tel: 0412-000-0000</div>}
                                    {s.key === 'storeEmail' && <div style={{ textAlign: 'center', color: '#555' }}>email@tienda.com</div>}
                                    {s.key === 'taxNumber' && <div style={{ textAlign: 'center', color: '#555' }}>RIF: J-12345678-9</div>}
                                    {s.key.startsWith('divider') && <div style={{ borderTop: '1px dashed #999', margin: '6px 0' }} />}
                                    {s.key === 'receiptNumber' && <div>Recibo: #000001</div>}
                                    {s.key === 'date' && <div>Fecha: {new Date().toLocaleString('es-VE')}</div>}
                                    {s.key === 'employeeName' && <div>Empleado: Juan Pérez</div>}
                                    {s.key === 'customerName' && <div>Cliente: María García</div>}
                                    {s.key === 'orderItems' && (
                                        <div style={{ borderTop: '1px dashed #999', borderBottom: '1px dashed #999', padding: '4px 0', margin: '4px 0' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Artículo A x2</span><span>$10.00</span></div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Artículo B x1</span><span>$5.00</span></div>
                                            {enabledSections.find(x => x.key === 'itemDescription') && <div style={{ color: '#888', fontSize: 11, paddingLeft: 8 }}>Descripción del artículo aquí</div>}
                                        </div>
                                    )}
                                    {s.key === 'subtotal' && <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><span>$15.00</span></div>}
                                    {s.key === 'tax' && <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>IVA 16%</span><span>$2.40</span></div>}
                                    {s.key === 'discount' && <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2e7d32' }}><span>Descuento</span><span>-$1.50</span></div>}
                                    {s.key === 'total' && <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14 }}><span>TOTAL</span><span>$15.90</span></div>}
                                    {s.key === 'paymentMethod' && <div>Pago: Efectivo</div>}
                                    {s.key === 'footerText' && <div style={{ textAlign: 'center', marginTop: 8, color: '#555' }}>{footerText || '¡Gracias por su visita! 🔥'}</div>}
                                    {s.key === 'qrCode' && <div style={{ textAlign: 'center', margin: '8px 0' }}>▪▪▪ [QR] ▪▪▪</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
