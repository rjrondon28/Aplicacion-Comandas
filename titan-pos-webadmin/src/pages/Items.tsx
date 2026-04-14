import { useState, useEffect } from 'react';
import { api, API_URL } from '../api';
import { useAuth } from '../context/AuthContext';
import { NumInput } from '../components/NumInput';

// ── Base URL del backend para imágenes ───────────────────────────────────────
const BACKEND = API_URL.replace('/api/v1', ''); // http://localhost:3000

// ── Helper: convierte ruta relativa a URL absoluta ────────────────────────────
const imgSrc = (url?: string) =>
    !url ? '' : url.startsWith('http') ? url : `${BACKEND}${url}`;

// ── Tipos ────────────────────────────────────────────────────────────────────
interface Category { id: string; name: string; color?: string; }
interface ModGroup { id: string; name: string; modifiers: { id: string; name: string; priceAdjustment: number }[]; }
interface Tax { id: string; name: string; rate: number; type: string; }
interface Discount { id: string; name: string; type: string; value: number; }
interface Item { id: string; name: string; description?: string; imageUrl?: string; itemColor?: string; itemShape?: string; isActive?: boolean; sellUnit?: string; isComposite?: boolean; category?: Category; tax?: Tax; variants?: any[]; modifiers?: any[]; compositeOf?: any[]; }

// ── Formas de representación visual ─────────────────────────────────────────
const SHAPES = [
    { key: 'square', label: '■', borderRadius: 8 },
    { key: 'rounded', label: '▣', borderRadius: 20 },
    { key: 'circle', label: '●', borderRadius: 50 },
];
const PALETTE = [
    '#e8380d', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6',
    '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#64748b',
];

// ── Componente principal ──────────────────────────────────────────────────────
export default function ItemsPage() {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filterCat, setFilterCat] = useState('');
    const [modal, setModal] = useState<Item | null | 'new'>(null);
    const [categories, setCategories] = useState<Category[]>([]);

    const fetch = () => {
        setLoading(true);
        api.get('/items', { params: { includeInactive: 'true' } })
            .then(r => setItems(r.data))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetch();
        api.get('/categories').then(r => setCategories(r.data));
    }, []);

    const filtered = items.filter(it => {
        const matchSearch = it.name.toLowerCase().includes(search.toLowerCase());
        const matchCat = filterCat ? it.category?.id === filterCat : true;
        return matchSearch && matchCat;
    });

    const toggle = async (item: Item) => {
        await api.patch(`/items/${item.id}`, { isActive: !item.isActive });
        fetch();
    };

    const remove = async (item: Item) => {
        if (!confirm(`¿Eliminar "${item.name}"?`)) return;
        await api.delete(`/items/${item.id}`);
        fetch();
    };

    // ── Badge visual del artículo (fuera del componente para evitar re-mounts) ───
    function ItemBadge({ item }: { item: Item }) {
        const br = SHAPES.find(s => s.key === (item.itemShape ?? 'rounded'))?.borderRadius ?? 12;
        const src = imgSrc(item.imageUrl);
        if (src) {
            return <img src={src} alt={item.name} style={{ width: 40, height: 40, borderRadius: br, objectFit: 'cover' }} />;
        }
        return (
            <div style={{
                width: 40, height: 40, borderRadius: br,
                background: item.itemColor ?? '#e8380d',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: 16,
            }}>
                {item.name.charAt(0).toUpperCase()}
            </div>
        );
    }

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">🛒 Artículos</h1>
                <div className="flex gap-3">
                    <input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 180 }} />
                    <select value={filterCat} onChange={e => setFilterCat(e.target.value)} style={{ width: 160 }}>
                        <option value="">Todas las categorías</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <button className="btn btn-primary" onClick={() => setModal('new')}>+ Nuevo artículo</button>
                </div>
            </div>

            {loading ? <div className="spinner" /> : (
                <div className="card">
                    <table>
                        <thead>
                            <tr><th>Artículo</th><th>Categoría</th><th>Precio</th><th>Tipo</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr>
                        </thead>
                        <tbody>
                            {filtered.map(item => (
                                <tr
                                    key={item.id}
                                    onClick={() => setModal(item)}
                                    style={{ cursor: 'pointer' }}
                                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface2)')}
                                    onMouseLeave={e => (e.currentTarget.style.background = '')}
                                >
                                    <td>
                                        <div className="flex gap-3" style={{ alignItems: 'center' }}>
                                            <ItemBadge item={item} />
                                            <div>
                                                <div style={{ fontWeight: 600 }}>{item.name}</div>
                                                <div className="text-muted text-sm">{item.description?.slice(0, 40) ?? '—'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        {item.category
                                            ? <span style={{ background: item.category.color + '33', color: item.category.color, borderRadius: 999, padding: '2px 10px', fontSize: 12 }}>{item.category.name}</span>
                                            : <span className="text-muted">—</span>}
                                    </td>
                                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>${Number(item.variants?.[0]?.price ?? 0).toFixed(2)}</td>
                                    <td className="text-sm text-muted">
                                        {item.isComposite ? '🔗 Compuesto' : item.sellUnit === 'WEIGHT' ? '⚖️ Peso' : item.sellUnit === 'VOLUME' ? '🧪 Volumen' : '📦 Unidad'}
                                    </td>
                                    <td className="text-sm">{item.variants?.[0] ? '—' : '—'}</td>
                                    <td>
                                        <span className={`badge ${item.isActive ? 'badge-owner' : 'badge-cashier'}`}>{item.isActive ? 'Activo' : 'Inactivo'}</span>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button className="btn btn-ghost btn-sm" onClick={() => setModal(item)}>Editar</button>
                                            <button className="btn btn-ghost btn-sm" onClick={() => toggle(item)}>{item.isActive ? 'Desactivar' : 'Activar'}</button>
                                            <button className="btn btn-danger btn-sm" onClick={() => remove(item)}>Eliminar</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {modal !== null && (
                <ItemModal
                    item={modal === 'new' ? null : modal}
                    onClose={() => setModal(null)}
                    onSaved={() => { setModal(null); fetch(); }}
                />
            )}
        </div>
    );
}

// ── Modal formulario completo ─────────────────────────────────────────────────
function ItemModal({ item, onClose, onSaved }: { item?: Item | null; onClose: () => void; onSaved: () => void }) {
    const { user } = useAuth();
    const storeId: string | undefined = (user as any)?.storeId;

    const [categories, setCategories] = useState<Category[]>([]);
    const [modGroups, setModGroups] = useState<ModGroup[]>([]);
    const [taxes, setTaxes] = useState<Tax[]>([]);
    const [allItems, setAllItems] = useState<Item[]>([]); // para el compuesto

    // Formulario
    const [name, setName] = useState(item?.name ?? '');
    const [description, setDescription] = useState(item?.description ?? '');
    const [categoryId, setCategoryId] = useState(item?.category?.id ?? '');
    const [taxId, setTaxId] = useState(item?.tax?.id ?? '');
    const [sellUnit, setSellUnit] = useState(item?.sellUnit ?? 'UNIT');
    const [isActive, setIsActive] = useState(item?.isActive ?? true);
    const [isComposite, setIsComposite] = useState(item?.isComposite ?? false);
    const [price, setPrice] = useState(Number(item?.variants?.[0]?.price ?? 0));
    const [cost, setCost] = useState(Number(item?.variants?.[0]?.cost ?? 0));
    const [trackInv, setTrackInv] = useState(true);
    const [stock, setStock] = useState(0);
    const [lowStock, setLowStock] = useState(5);
    const [selModGroups, setSelModGroups] = useState<string[]>(item?.modifiers?.map((m: any) => m.groupId) ?? []);
    const [components, setComponents] = useState<{ childId: string; quantity: number; name: string; unitPrice: number }[]>(
        item?.compositeOf?.map((c: any) => ({ childId: c.childId, quantity: Number(c.quantity), name: c.child?.name ?? '', unitPrice: Number(c.child?.variants?.[0]?.price ?? 0) })) ?? []
    );
    const [itemColor, setItemColor] = useState(item?.itemColor ?? '#e8380d');
    const [itemShape, setItemShape] = useState(item?.itemShape ?? 'rounded');
    const [imgFile, setImgFile] = useState<File | null>(null);
    // imgSrc() convierte /uploads/... → http://localhost:3000/uploads/...
    const [imgPreview, setImgPreview] = useState(imgSrc(item?.imageUrl));
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState<'general' | 'inventory' | 'modifiers' | 'composite' | 'visual'>('general');

    useEffect(() => {
        api.get('/categories').then(r => setCategories(r.data));
        api.get('/modifiers/groups').catch(() => api.get('/modifiers')).then(r => setModGroups(r.data));
        api.get('/taxes').catch(() => setTaxes([])).then(r => Array.isArray(r?.data) && setTaxes(r.data));
        if (!item) return;
        api.get('/items', { params: { includeInactive: 'true' } }).then(r => setAllItems(r.data.filter((i: Item) => i.id !== item?.id)));
        // Cargar stock actual del storeItem si existe
        if (storeId) {
            api.get(`/items/${item.id}/store/${storeId}`).then(r => {
                if (r.data) {
                    setStock(Number(r.data.stock ?? 0));
                    setLowStock(Number(r.data.lowStockAlert ?? 5));
                    setTrackInv(r.data.trackInventory ?? true);
                }
            }).catch(() => { });
        }
    }, []);

    const compositeTotal = components.reduce((s, c) => s + c.unitPrice * c.quantity, 0);
    if (isComposite && price === 0 && compositeTotal > 0) setPrice(compositeTotal);

    const addComponent = (childId: string) => {
        const it = allItems.find(i => i.id === childId);
        if (!it || components.find(c => c.childId === childId)) return;
        const unitPrice = Number(it.variants?.[0]?.price ?? 0);
        setComponents(prev => [...prev, { childId, quantity: 1, name: it.name, unitPrice }]);
    };

    const toggleMod = (gId: string) =>
        setSelModGroups(prev => prev.includes(gId) ? prev.filter(x => x !== gId) : [...prev, gId]);

    const handleImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0]; if (!f) return;
        setImgFile(f); setImgPreview(URL.createObjectURL(f));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(''); setLoading(true);

        // Validar que alerta de stock bajo no supere el stock disponible
        if (trackInv && lowStock > stock && stock > 0) {
            setError(`⚠️ La alerta de stock bajo (${lowStock}) no puede ser mayor al stock actual (${stock}).`);
            setLoading(false); return;
        }

        try {
            const body: any = {
                name, description, categoryId: categoryId || undefined, taxId: taxId || undefined,
                sellUnit, isActive, isComposite, price, cost, trackInventory: trackInv,
                stock, lowStockAlert: lowStock, itemColor, itemShape,
                modifierGroupIds: selModGroups,
                components: isComposite ? components.map(c => ({ childId: c.childId, quantity: c.quantity })) : [],
                // storeId para upsert de StoreItem con stock
                storeId: storeId || undefined,
            };
            let saved: any;
            if (item) saved = await api.patch(`/items/${item.id}`, body);
            else saved = await api.post('/items', body);

            if (imgFile && saved?.data?.id) {
                const fd = new FormData();
                fd.append('file', imgFile);
                await api.patch(`/items/${saved.data.id}/image`, fd, { headers: { 'Content-Type': 'multipart/form-data' } }).catch(() => { });
            }
            onSaved();
        } catch (err: any) {
            const raw = err.response?.data?.message ?? err.message;
            setError(Array.isArray(raw) ? raw.join('\n') : raw ?? 'Error');
        } finally { setLoading(false); }
    };

    const br = SHAPES.find(s => s.key === itemShape)?.borderRadius ?? 12;
    const TAB = (key: typeof activeTab, label: string) => (
        <button type="button" className={`btn ${activeTab === key ? 'btn-primary' : 'btn-ghost'} btn-sm`} onClick={() => setActiveTab(key)}>{label}</button>
    );

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()} style={{ width: 680, maxHeight: '90vh', overflowY: 'auto' }}>
                <h3 className="modal-title">{item ? `Editar: ${item.name}` : 'Nuevo artículo'}</h3>
                {error && <div style={{ color: 'var(--error)', marginBottom: 12, fontSize: 13 }}>{error}</div>}

                {/* Tabs de sección */}
                <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                    {TAB('general', '📝 General')}
                    {TAB('inventory', '📦 Inventario')}
                    {TAB('modifiers', '⚙️ Modificadores')}
                    {TAB('composite', '🔗 Componentes')}
                    {TAB('visual', '🎨 Visual')}
                </div>

                <form onSubmit={handleSubmit}>

                    {/* ── PESTAÑA: GENERAL ── */}
                    {activeTab === 'general' && (
                        <div className="flex-col gap-3">
                            <div className="form-field">
                                <label>Nombre del artículo *</label>
                                <input value={name} onChange={e => setName(e.target.value)} required placeholder="Ej: Hamburguesa Clásica" />
                            </div>
                            <div className="form-field">
                                <label>Descripción</label>
                                <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción corta..." />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                <div className="form-field">
                                    <label>Categoría</label>
                                    <select value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                                        <option value="">Sin categoría</option>
                                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                                <div className="form-field">
                                    <label>Impuesto</label>
                                    <select value={taxId} onChange={e => setTaxId(e.target.value)}>
                                        <option value="">Sin impuesto</option>
                                        {taxes.map(t => <option key={t.id} value={t.id}>{t.name} ({(Number(t.rate) * 100).toFixed(0)}%)</option>)}
                                    </select>
                                </div>
                                <div className="form-field">
                                    <label>Precio de venta ($)</label>
                                    <NumInput value={price} onChange={setPrice} />
                                    {isComposite && compositeTotal > 0 && (
                                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Calculado: ${compositeTotal.toFixed(2)}</span>
                                    )}
                                </div>
                                <div className="form-field">
                                    <label>Costo ($)</label>
                                    <NumInput value={cost} onChange={setCost} />
                                </div>
                                <div className="form-field">
                                    <label>Se vende por</label>
                                    <select value={sellUnit} onChange={e => setSellUnit(e.target.value)}>
                                        <option value="UNIT">📦 Unidad</option>
                                        <option value="WEIGHT">⚖️ Peso (kg/lb)</option>
                                        <option value="VOLUME">🧪 Volumen (L/ml)</option>
                                    </select>
                                </div>
                                <div className="form-field" style={{ justifyContent: 'center', paddingTop: 24 }}>
                                    <label style={{ display: 'flex', gap: 10, alignItems: 'center', cursor: 'pointer' }}>
                                        <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} />
                                        <span>Disponible para la venta</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── PESTAÑA: INVENTARIO ── */}
                    {activeTab === 'inventory' && (
                        <div className="flex-col gap-3">
                            <div style={{ display: 'flex', gap: 16 }}>
                                <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer', padding: 12, borderRadius: 10, border: `2px solid ${!isComposite ? 'var(--primary)' : 'var(--border)'}`, flex: 1 }} onClick={() => setIsComposite(false)}>
                                    <input type="radio" checked={!isComposite} onChange={() => setIsComposite(false)} />
                                    <div><div style={{ fontWeight: 700 }}>📦 Rastrear inventario</div><div className="text-sm text-muted">Control de stock por unidades</div></div>
                                </label>
                                <label style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer', padding: 12, borderRadius: 10, border: `2px solid ${isComposite ? 'var(--primary)' : 'var(--border)'}`, flex: 1 }} onClick={() => { setIsComposite(true); setActiveTab('composite'); }}>
                                    <input type="radio" checked={isComposite} onChange={() => setIsComposite(true)} />
                                    <div><div style={{ fontWeight: 700 }}>🔗 Artículo compuesto</div><div className="text-sm text-muted">Formado por varios productos</div></div>
                                </label>
                            </div>
                            {!isComposite && (
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                    <div className="form-field">
                                        <label>Stock actual</label>
                                        <NumInput value={stock} onChange={setStock} decimals={3} />
                                    </div>
                                    <div className="form-field">
                                        <label>⚠️ Alerta de stock bajo</label>
                                        <NumInput value={lowStock} onChange={setLowStock} decimals={0} />
                                    </div>
                                    <div className="form-field" style={{ gridColumn: 'span 2' }}>
                                        <label style={{ display: 'flex', gap: 10, alignItems: 'center', cursor: 'pointer' }}>
                                            <input type="checkbox" checked={trackInv} onChange={e => setTrackInv(e.target.checked)} />
                                            <span>Activar rastreo de inventario</span>
                                        </label>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── PESTAÑA: MODIFICADORES ── */}
                    {activeTab === 'modifiers' && (
                        <div className="flex-col gap-2">
                            <p className="text-sm text-muted mb-2">Selecciona los grupos de modificadores que aplican a este artículo:</p>
                            {modGroups.length === 0 && <p className="text-muted text-sm">No hay grupos de modificadores creados aún.</p>}
                            {modGroups.map(g => (
                                <label key={g.id} style={{
                                    display: 'flex', gap: 12, alignItems: 'flex-start',
                                    padding: 12, borderRadius: 10, cursor: 'pointer',
                                    border: `2px solid ${selModGroups.includes(g.id) ? 'var(--primary)' : 'var(--border)'}`,
                                    background: selModGroups.includes(g.id) ? 'rgba(232,56,13,.08)' : 'transparent',
                                }} onClick={() => toggleMod(g.id)}>
                                    <input type="checkbox" checked={selModGroups.includes(g.id)} onChange={() => { }} />
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{g.name}</div>
                                        <div className="text-sm text-muted">{g.modifiers?.map(m => `${m.name} (+$${Number(m.priceAdjustment).toFixed(2)})`).join(' · ')}</div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    )}

                    {/* ── PESTAÑA: ARTÍCULO COMPUESTO ── */}
                    {activeTab === 'composite' && (
                        <div className="flex-col gap-3">
                            <div className="flex gap-3">
                                <select onChange={e => e.target.value && addComponent(e.target.value)} defaultValue="" style={{ flex: 1 }}>
                                    <option value="">+ Agregar componente...</option>
                                    {allItems.filter(i => !components.find(c => c.childId === i.id)).map(i => (
                                        <option key={i.id} value={i.id}>{i.name} (${Number(i.variants?.[0]?.price ?? 0).toFixed(2)})</option>
                                    ))}
                                </select>
                            </div>
                            {components.length === 0 && <p className="text-muted text-sm text-center" style={{ padding: 24 }}>Agrega componentes desde el selector de arriba.</p>}
                            {components.map((c, i) => (
                                <div key={c.childId} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--surface2)', borderRadius: 10 }}>
                                    <div style={{ flex: 1, fontWeight: 600 }}>{c.name}</div>
                                    <div className="text-sm text-muted">${c.unitPrice.toFixed(2)} c/u</div>
                                    <input type="number" step="0.001" min="0.001" value={c.quantity}
                                        onChange={e => setComponents(prev => prev.map((x, j) => j === i ? { ...x, quantity: Number(e.target.value) } : x))}
                                        style={{ width: 70 }} />
                                    <div style={{ fontWeight: 700, color: 'var(--primary)', minWidth: 70, textAlign: 'right' }}>
                                        = ${(c.unitPrice * c.quantity).toFixed(2)}
                                    </div>
                                    <button type="button" onClick={() => setComponents(p => p.filter((_, j) => j !== i))}
                                        style={{ background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer', fontSize: 18 }}>✕</button>
                                </div>
                            ))}
                            {components.length > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', background: 'rgba(232,56,13,.1)', borderRadius: 10, fontWeight: 700 }}>
                                    <span>💰 Total calculado:</span>
                                    <span style={{ color: 'var(--primary)', fontSize: 18 }}>${compositeTotal.toFixed(2)}</span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── PESTAÑA: VISUAL ── */}
                    {activeTab === 'visual' && (
                        <div className="flex-col gap-4">
                            {/* Preview */}
                            <div style={{ display: 'flex', gap: 20, alignItems: 'center', padding: 16, background: 'var(--surface2)', borderRadius: 12 }}>
                                <div style={{ width: 72, height: 72, borderRadius: br, background: imgPreview ? 'transparent' : itemColor, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,.3)' }}>
                                    {imgPreview ? <img src={imgPreview} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ color: '#fff', fontSize: 28, fontWeight: 800 }}>{name.charAt(0) || '?'}</span>}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: 16 }}>{name || 'Nombre del artículo'}</div>
                                    <div className="text-muted text-sm">Vista previa de la tarjeta en el POS</div>
                                </div>
                            </div>
                            {/* Forma */}
                            <div className="form-field">
                                <label>Forma</label>
                                <div className="flex gap-3">
                                    {SHAPES.map(s => (
                                        <button key={s.key} type="button" onClick={() => setItemShape(s.key)} style={{
                                            width: 48, height: 48, borderRadius: s.borderRadius,
                                            background: itemShape === s.key ? itemColor : 'var(--surface2)',
                                            border: `2px solid ${itemShape === s.key ? itemColor : 'var(--border)'}`,
                                            cursor: 'pointer', fontSize: 22,
                                        }}>{s.label}</button>
                                    ))}
                                </div>
                            </div>
                            {/* Color */}
                            <div className="form-field">
                                <label>Color</label>
                                <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                                    {PALETTE.map(c => (
                                        <button key={c} type="button" onClick={() => setItemColor(c)} style={{
                                            width: 36, height: 36, borderRadius: '50%', background: c, border: `3px solid ${itemColor === c ? '#fff' : 'transparent'}`,
                                            cursor: 'pointer', outline: itemColor === c ? `2px solid ${c}` : 'none',
                                        }} />
                                    ))}
                                    <input type="color" value={itemColor} onChange={e => setItemColor(e.target.value)} style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0 }} title="Color personalizado" />
                                </div>
                            </div>
                            {/* Imagen */}
                            <div className="form-field">
                                <label>Imagen del artículo (reemplaza color/forma)</label>
                                {imgPreview && (
                                    <div className="flex gap-2 mb-2" style={{ alignItems: 'center' }}>
                                        <img src={imgPreview} alt="" style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 10 }} />
                                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setImgPreview(''); setImgFile(null); }}>✕ Quitar</button>
                                    </div>
                                )}
                                <input type="file" accept="image/*" onChange={handleImgChange} />
                            </div>
                        </div>
                    )}

                    {/* Botones */}
                    <div className="flex gap-2 justify-end mt-4" style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Guardando...' : '💾 Guardar artículo'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
