import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { api } from '../api';

interface AuthUser { id: string; name: string; email: string; role: string; storeId?: string; stores?: any[]; }
interface AuthCtx {
    user: AuthUser | null;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const Ctx = createContext<AuthCtx>(null!);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [user, setUser] = useState<AuthUser | null>(null);

    // useCallback para que logout sea estable y no cause re-renders infinitos en el useEffect
    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        if (!token) return;
        api.get('/auth/me')
            .then(r => setUser(r.data))
            .catch(() => logout());
    }, [token, logout]);

    const login = async (email: string, password: string) => {
        const res = await api.post('/auth/login', { email, password });
        const { accessToken } = res.data;
        localStorage.setItem('token', accessToken);
        setToken(accessToken);
    };

    return <Ctx.Provider value={{ user, token, login, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
