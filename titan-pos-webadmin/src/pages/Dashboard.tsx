import { useEffect, useState } from 'react';
import { api } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface KPI { label: string; value: string; icon: string; color?: string; }

export default function DashboardPage() {
    const [kpis, setKpis] = useState<KPI[]>([]);
    const [chart, setChart] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/reports?type=summary').catch(() => ({ data: {} })),
            api.get('/employees').catch(() => ({ data: [] })),
            api.get('/items').catch(() => ({ data: [] })),
            api.get('/reports?type=item&period=week').catch(() => ({ data: [] })),
        ]).then(([summary, emps, items, itemReport]) => {
            const s = summary.data;
            setKpis([
                { icon: '💰', label: 'Ventas hoy', value: `$${(s.todaySales ?? 0).toFixed(2)}` },
                { icon: '🧾', label: 'Transacciones hoy', value: String(s.todayCount ?? 0) },
                { icon: '👥', label: 'Empleados activos', value: String(emps.data?.length ?? 0) },
                { icon: '🛒', label: 'Artículos en catálogo', value: String(items.data?.length ?? 0) },
            ]);
            const ir = Array.isArray(itemReport.data) ? itemReport.data : [];
            setChart(ir.slice(0, 8).map((r: any) => ({ name: r.itemName ?? r.name, total: r.totalRevenue ?? r.total ?? 0 })));
        }).finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                    {new Date().toLocaleDateString('es-VE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
            </div>

            {loading ? <div className="spinner" /> : (
                <>
                    <div className="kpi-row">
                        {kpis.map(k => (
                            <div className="kpi-card" key={k.label}>
                                <div className="kpi-label">{k.icon} {k.label}</div>
                                <div className="kpi-value">{k.value}</div>
                            </div>
                        ))}
                    </div>

                    {chart.length > 0 && (
                        <div className="card">
                            <h3 style={{ marginBottom: 16, fontWeight: 700 }}>Top artículos esta semana</h3>
                            <ResponsiveContainer width="100%" height={240}>
                                <BarChart data={chart}>
                                    <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ background: '#1a1d27', border: '1px solid #2e3350', borderRadius: 8 }} />
                                    <Bar dataKey="total" fill="#e8380d" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
