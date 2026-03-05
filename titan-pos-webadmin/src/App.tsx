import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationsProvider } from './context/NotificationsContext';
import Sidebar from './components/Sidebar';
import { ToastStack, NotificationBell } from './components/Notifications';
import LoginPage from './pages/Login';
import DashboardPage from './pages/Dashboard';
import EmployeesPage from './pages/Employees';
import CustomersPage from './pages/Customers';
import ShiftsPage from './pages/Shifts';
import ItemsPage from './pages/Items';
import CategoriesPage from './pages/Categories';
import { DiscountsPage, ModifiersPage } from './pages/DiscountsModifiers';
import ReportsPage from './pages/Reports';
import ReceiptConfigPage from './pages/ReceiptConfig';
import SettingsPage from './pages/Settings';
import './index.css';

// ── Estilo de animación para toasts ──────────────────────────────────────────
const toastStyle = `
@keyframes slideIn {
    from { transform: translateX(120%); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
}
`;

function ProtectedLayout() {
  const { token, user } = useAuth();
  if (!token) return <Navigate to="/login" replace />;

  // Obtiene la tienda del usuario desde el store (o usa el primer store del user)
  const storeId = (user as any)?.storeId ?? (user as any)?.stores?.[0]?.storeId;

  return (
    <NotificationsProvider storeId={storeId}>
      {/* Inyecta keyframes de animación */}
      <style>{toastStyle}</style>

      <div className="main-layout">
        <Sidebar />
        <main className="page-content">
          {/* Topbar con campana de notificaciones */}
          <div style={{
            display: 'flex', justifyContent: 'flex-end',
            marginBottom: 8, marginTop: -8,
          }}>
            <NotificationBell />
          </div>

          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/shifts" element={<ShiftsPage />} />
            <Route path="/items" element={<ItemsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/discounts" element={<DiscountsPage />} />
            <Route path="/modifiers" element={<ModifiersPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/receipt-config" element={<ReceiptConfigPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Stack de toasts (esquina inferior derecha) */}
      <ToastStack />
    </NotificationsProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
