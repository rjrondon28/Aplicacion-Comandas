import { useEffect, useState } from 'react';
import { api } from '../api';

interface Employee {
    id: string; name: string; email: string; role: string;
    stores?: Array<{ pin: string; store: { id: string; name: string } }>;
}

function roleBadge(role: string) {
    const map: Record<string, string> = { OWNER: 'badge-owner', MANAGER: 'badge-manager', CASHIER: 'badge-cashier' };
    return <span className={`badge ${map[role] ?? 'badge-cashier'}`}>{role}</span>;
}

interface ModalProps { emp?: Employee | null; onClose: () => void; onSaved: () => void; }
function EmployeeModal({ emp, onClose, onSaved }: ModalProps) {
    const isEdit = !!emp;
    const [form, setForm] = useState({ name: emp?.name ?? '', email: emp?.email ?? '', password: '', role: emp?.role ?? 'CASHIER', pin: '' });
    const [storeId, setStoreId] = useState('');
    const [stores, setStores] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/stores').then(r => { setStores(r.data); if (r.data[0]) setStoreId(r.data[0].id); });
    }, []);

    const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            if (isEdit) {
                await api.patch(`/employees/${emp?.id}/role`, { role: form.role });
                if (form.pin && /^\d{4}$/.test(form.pin))
                    await api.patch(`/employees/${emp?.id}/pin`, { storeId, pin: form.pin });
            } else {
                await api.post('/employees', { ...form, storeId });
            }
            onSaved();
        } catch (err: any) {
            const raw = err.response?.data?.message ?? err.message;
            setError(Array.isArray(raw) ? raw.join('\n') : raw);
        } finally { setLoading(false); }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">{isEdit ? `Editar: ${emp?.name}` : 'Nuevo Empleado'}</h3>
                {error && <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12 }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        {!isEdit && <>
                            <div className="form-field"><label>Nombre</label><input value={form.name} onChange={set('name')} required /></div>
                            <div className="form-field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} required /></div>
                            <div className="form-field"><label>Contraseña inicial</label><input type="password" value={form.password} onChange={set('password')} required minLength={8} /></div>
                        </>}
                        <div className="form-field">
                            <label>Rol</label>
                            <select value={form.role} onChange={set('role')}>
                                <option value="CASHIER">Cajero</option>
                                <option value="MANAGER">Gerente</option>
                                <option value="OWNER">Propietario</option>
                            </select>
                        </div>
                        <div className="form-field">
                            <label>PIN (4 dígitos){isEdit && ' — dejar vacío para no cambiar'}</label>
                            <input value={form.pin} onChange={set('pin')} maxLength={4} placeholder="1234" inputMode="numeric" />
                        </div>
                        {stores.length > 0 && <div className="form-field form-full">
                            <label>Tienda</label>
                            <select value={storeId} onChange={e => setStoreId(e.target.value)}>
                                {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>}
                    </div>
                    <div className="flex gap-2 justify-end mt-4">
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function EmployeesPage() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState<Employee | null | 'new'>(null);

    const fetchEmployees = () => {
        setLoading(true);
        api.get('/employees').then(r => setEmployees(r.data)).finally(() => setLoading(false));
    };

    useEffect(() => { fetchEmployees(); }, []);

    const deactivate = async (id: string, name: string) => {
        if (!confirm(`¿Desactivar a ${name}?`)) return;
        await api.delete(`/employees/${id}`);
        fetchEmployees();
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">👥 Empleados</h1>
                <button className="btn btn-primary" onClick={() => setModal('new')}>+ Nuevo empleado</button>
            </div>

            {loading ? <div className="spinner" /> : (
                <div className="card">
                    <table>
                        <thead><tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Tienda</th><th>PIN</th><th>Acciones</th></tr></thead>
                        <tbody>
                            {employees.map(e => (
                                <tr key={e.id}>
                                    <td style={{ fontWeight: 600 }}>{e.name}</td>
                                    <td className="text-muted">{e.email}</td>
                                    <td>{roleBadge(e.role)}</td>
                                    <td className="text-sm text-muted">{e.stores?.[0]?.store?.name ?? '—'}</td>
                                    <td>
                                        <span style={{ fontFamily: 'monospace', letterSpacing: 2, background: 'var(--surface2)', padding: '2px 8px', borderRadius: 4 }}>
                                            {e.stores?.[0]?.pin ? '••••' : '—'}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button className="btn btn-ghost btn-sm" onClick={() => setModal(e)}>Editar</button>
                                            <button className="btn btn-danger btn-sm" onClick={() => deactivate(e.id, e.name)}>Desactivar</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {modal && (
                <EmployeeModal
                    emp={modal === 'new' ? null : modal}
                    onClose={() => setModal(null)}
                    onSaved={() => { setModal(null); fetchEmployees(); }}
                />
            )}
        </div>
    );
}
