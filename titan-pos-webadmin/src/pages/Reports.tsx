import { useEffect, useState } from 'react';
import { api } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

type ReportType = 'by-item' | 'by-category' | 'by-employee' | 'by-payment-type' | 'by-discount' | 'receipts-summary';
const TYPES: { key: ReportType; label: string; icon: string }[] = [
    { key: 'by-item', label: 'Por artículo', icon: '🛒' },
    { key: 'by-category', label: 'Por categoría', icon: '🏷️' },
    { key: 'by-employee', label: 'Por empleado', icon: '👥' },
    { key: 'by-payment-type', label: 'Método de pago', icon: '💳' },
    { key: 'by-discount', label: 'Descuentos', icon: '💰' },
    { key: 'receipts-summary', label: 'Recibos', icon: '🧾' },
];

interface Employee { id: string; name: string; }
interface Store { id: string; name: string; }

export default function ReportsPage() {
    const [type, setType] = useState<ReportType>('by-item');
    const [from, setFrom] = useState(() => {
        const d = new Date(); d.setDate(1);
        return d.toISOString().split('T')[0];
    });
    const [to, setTo] = useState(new Date().toISOString().split('T')[0]);
    const [employeeId, setEmployeeId] = useState('');
    const [storeId, setStoreId] = useState('');
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [stores, setStores] = useState<Store[]>([]);
    const [data, setData] = useState<any[]>([]);
    const [summary, setSummary] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    // Cargar empleados y tiendas al montar
    useEffect(() => {
        api.get('/employees').then(r => setEmployees(r.data));
        api.get('/auth/stores').then(r => {
            const s = Array.isArray(r.data) ? r.data : [];
            setStores(s);
            if (s[0]) setStoreId(s[0].id);
        });
    }, []);

    // Cargar datos cuando cambia filtro
    useEffect(() => {
        if (!storeId) return;
        setLoading(true);

        const params: Record<string, string> = { storeId, from, to };
        if (employeeId && type === 'by-employee') params.employeeId = employeeId;

        // Si es por-empleado con un empleado específico, usar el endpoint de receipts filtrado
        const endpoint = (type === 'by-employee' && employeeId)
            ? `/reports/by-employee`
            : `/reports/${type}`;

        Promise.all([
            api.get(endpoint, { params }).catch(() => ({ data: [] })),
            api.get('/reports/dashboard', { params: { storeId } }).catch(() => ({ data: null })),
        ]).then(([res, dash]) => {
            setData(Array.isArray(res.data) ? res.data : []);
            setSummary(dash.data);
        }).finally(() => setLoading(false));
    }, [type, from, to, storeId, employeeId]);

    // Detecta la clave para el eje X del gráfico según el tipo de reporte
    const chartXKey = (): string => {
        if (!data[0]) return 'name';
        const keys = Object.keys(data[0]);
        const nameKeys = ['itemName', 'categoryName', 'employeeName', 'paymentType', 'discountName', 'date'];
        return nameKeys.find(k => keys.includes(k)) ?? keys[0];
    };
    const chartValKey = (): string => {
        if (!data[0]) return 'total';
        const keys = Object.keys(data[0]);
        const valKeys = ['totalRevenue', 'totalSales', 'total', 'amount'];
        return valKeys.find(k => keys.includes(k)) ?? keys[1] ?? keys[0];
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">📈 Reportes</h1>
            </div>

            {/* KPIs del dashboard */}
            {summary && (
                <div className="kpi-row mb-4">
                    <div className="kpi-card"><div className="kpi-label">💰 Ingresos hoy</div><div className="kpi-value">${Number(summary.todaySales ?? 0).toFixed(2)}</div></div>
                    <div className="kpi-card"><div className="kpi-label">🧾 Transacciones hoy</div><div className="kpi-value">{summary.todayCount ?? 0}</div></div>
                    <div className="kpi-card"><div className="kpi-label">📅 Ingresos del mes</div><div className="kpi-value">${Number(summary.monthSales ?? 0).toFixed(2)}</div></div>
                    <div className="kpi-card"><div className="kpi-label">📊 Promedio por venta</div><div className="kpi-value">${Number(summary.avgTicket ?? 0).toFixed(2)}</div></div>
                </div>
            )}

            {/* Filtros */}
            <div className="card mb-4">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
                    <div className="form-field">
                        <label>Desde</label>
                        <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
                    </div>
                    <div className="form-field">
                        <label>Hasta</label>
                        <input type="date" value={to} onChange={e => setTo(e.target.value)} />
                    </div>
                    {stores.length > 0 && (
                        <div className="form-field">
                            <label>Tienda</label>
                            <select value={storeId} onChange={e => setStoreId(e.target.value)}>
                                {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                    )}
                    <div className="form-field">
                        <label>Empleado (opcional)</label>
                        <select value={employeeId} onChange={e => setEmployeeId(e.target.value)}>
                            <option value="">Todos los empleados</option>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            {/* Tabs de tipo de reporte */}
            <div className="flex gap-2 mb-4" style={{ flexWrap: 'wrap' }}>
                {TYPES.map(t => (
                    <button key={t.key} className={`btn ${type === t.key ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setType(t.key)}>
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="spinner" /> : data.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 48 }}>
                    Sin datos para el período y filtros seleccionados
                </div>
            ) : (
                <>
                    {/* Gráfico */}
                    <div className="card mb-4">
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={data.slice(0, 15)} margin={{ left: 0, right: 8 }}>
                                <XAxis dataKey={chartXKey()} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
                                <Tooltip
                                    contentStyle={{ background: '#1a1d27', border: '1px solid #2e3350', borderRadius: 8 }}
                                    labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#e8380d' }}
                                />
                                <Bar dataKey={chartValKey()} fill="#e8380d" radius={[4, 4, 0, 0]} name="Total ($)" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Tabla dinámica */}
                    <div className="card">
                        <table>
                            <thead>
                                <tr>{Object.keys(data[0]).map(k => <th key={k}>{k}</th>)}</tr>
                            </thead>
                            <tbody>
                                {data.map((row, i) => (
                                    <tr key={i}>
                                        {Object.values(row).map((v: any, j) => (
                                            <td key={j}>
                                                {typeof v === 'number'
                                                    ? (v % 1 !== 0 ? `$${v.toFixed(2)}` : v)
                                                    : v ?? '—'}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}
