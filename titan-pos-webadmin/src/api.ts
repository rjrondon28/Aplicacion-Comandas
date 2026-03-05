import axios from 'axios';

export const API_URL = 'http://localhost:3000/api/v1'; // webadmin corre en el mismo PC que el backend
// Si el backend está en otro servidor: export const API_URL = 'http://TU-IP:3000/api/v1';

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    (r) => r,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);
