import { useEffect, useState } from 'react';
import { api } from '../api';

interface Employee { id: string; name: string; role: string; }
interface ClockEntry { id: string; clockIn: string; clockOut?: string; duration?: string; }

function duration(c: ClockEntry): string {
    if (!c.clockOut) return '⏳ En turno';
    const ms = new Date(c.clockOut).getTime() - new Date(c.clockIn).getTime();
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    return `${h}h ${m}m`;
}

export default function ShiftsPage() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [selectedId, setSelectedId] = useState('');
    const [history, setHistory] = useState<ClockEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [summary, setSummary] = useState({ totalShifts: 0, totalHours: 0 });

    useEffect(() => {
        api.get('/employees').then(r => {
            setEmployees(r.data);
            if (r.data[0]) setSelectedId(r.data[0].id);
        });
    }, []);

    useEffect(() => {
        if (!selectedId) return;
        setLoading(true);
        api.get(`/employees/${selectedId}/clock-history`)
            .then(r => {
                const entries: ClockEntry[] = r.data;
                setHistory(entries);
                // Calcular resumen
                const completed = entries.filter(e => e.clockOut);
                const totalMs = completed.reduce((acc, e) => {
                    return acc + (new Date(e.clockOut!).getTime() - new Date(e.clockIn).getTime());
                }, 0);
                setSummary({ totalShifts: entries.length, totalHours: Math.round(totalMs / 3600000 * 10) / 10 });
            })
            .finally(() => setLoading(false));
    }, [selectedId]);

    const selectedEmployee = employees.find(e => e.id === selectedId);

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">⏰ Turnos y Asistencia</h1>
            </div>

            {/* Selector de empleado */}
            <div className="card mb-4">
                <div className="flex gap-3 items-center">
                    <label style={{ color: 'var(--text-muted)', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>Seleccionar empleado:</label>
                    <select value={selectedId} onChange={e => setSelectedId(e.target.value)} style={{ maxWidth: 280 }}>
                        {employees.map(e => <option key={e.id} value={e.id}>{e.name} ({e.role})</option>)}
                    </select>
                </div>
            </div>

            {/* KPIs del empleado seleccionado */}
            {selectedEmployee && (
                <div className="kpi-row mb-4">
                    <div className="kpi-card">
                        <div className="kpi-label">👤 Empleado</div>
                        <div className="kpi-value" style={{ fontSize: 18 }}>{selectedEmployee.name}</div>
                    </div>
                    <div className="kpi-card">
                        <div className="kpi-label">📋 Total turnos</div>
                        <div className="kpi-value">{summary.totalShifts}</div>
                    </div>
                    <div className="kpi-card">
                        <div className="kpi-label">⏱️ Horas registradas</div>
                        <div className="kpi-value">{summary.totalHours}h</div>
                    </div>
                </div>
            )}

            {/* Historial de turnos */}
            {loading ? <div className="spinner" /> : (
                <div className="card">
                    <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Historial de turnos</h3>
                    {history.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 24 }}>Sin turnos registrados</p>
                    ) : (
                        <table>
                            <thead><tr><th>#</th><th>Entrada</th><th>Salida</th><th>Duración</th><th>Estado</th></tr></thead>
                            <tbody>
                                {history.map((c, i) => (
                                    <tr key={c.id}>
                                        <td className="text-muted text-sm">{history.length - i}</td>
                                        <td>{new Date(c.clockIn).toLocaleString('es-VE')}</td>
                                        <td>{c.clockOut ? new Date(c.clockOut).toLocaleString('es-VE') : <span style={{ color: 'var(--warning)' }}>—</span>}</td>
                                        <td style={{ fontWeight: 600 }}>{duration(c)}</td>
                                        <td>
                                            {c.clockOut
                                                ? <span className="badge badge-cashier">Completado</span>
                                                : <span className="badge badge-owner">Activo</span>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}
