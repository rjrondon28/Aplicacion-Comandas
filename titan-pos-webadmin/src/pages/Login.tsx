import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const nav = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); setLoading(true);
        try {
            await login(email, password);
            nav('/');
        } catch (err: any) {
            const raw = err.response?.data?.message ?? err.message;
            setError(Array.isArray(raw) ? raw.join('\n') : raw ?? 'Error al iniciar sesión');
        } finally { setLoading(false); }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
            <div style={{ width: 400 }}>
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{ fontSize: 40 }}>🔥</div>
                    <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)', marginTop: 8 }}>Pal'Puente HOT</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>Panel de Administración</p>
                </div>
                <div className="card">
                    <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Iniciar sesión</h2>
                    {error && (
                        <div style={{ background: 'rgba(239,68,68,.12)', border: '1px solid var(--error)', borderRadius: 8, color: 'var(--error)', fontSize: 13, marginBottom: 16, padding: '10px 14px' }}>
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="flex-col gap-3">
                        <div className="form-field">
                            <label>Email</label>
                            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@palpuente.com" required />
                        </div>
                        <div className="form-field">
                            <label>Contraseña</label>
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
                        </div>
                        <button className="btn btn-primary w-full" type="submit" disabled={loading} style={{ marginTop: 8 }}>
                            {loading ? 'Entrando...' : 'Entrar →'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
