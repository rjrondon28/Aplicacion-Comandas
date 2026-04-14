---
description: Guía de Desarrollo y Workflow para el Web Admin (Back Office) de Titan POS
---

# 🚀 Titan POS: Workflow de Desarrollo del Back Office

Este workflow define los estándares, arquitectura y pasos para desarrollar nuevas funcionalidades en el Web Admin de Titan POS.

## 🏗️ 1. Arquitectura y Stack
- **Frontend**: Vite + React + TypeScript.
- **Estilos**: Vanilla CSS (`index.css` y `App.css`) priorizando un diseño moderno, oscuro/claro y sin frameworks pesados como Tailwind salvo requerimiento expreso.
- **Llamadas a API**: Axios instanciado en `src/api.ts` (apunta a `localhost:3000/api/v1`).
- **Estado Global**: Principalmente React Context (e.g. `AuthContext`, `NotificationsContext`).

## 🔄 2. Flujo de Trabajo para Nuevas Funcionalidades (Pantallas)

1. **Definir la Ruta**: 
   Añade la nueva ruta en `src/App.tsx` dentro del `<Routes>` protegido por token.
2. **Crear la Página**: 
   Ubicación: `src/pages/NombrePagina.tsx`.
   - Utiliza la estructura base: `<div className="page-header">` con su `<h1>`.
   - Envuelve el contenido principal en `<div className="card">`.
3. **Sidebar**:
   - Registra el nuevo enlace de navegación en `src/components/Sidebar.tsx` asignándole un emoji representativo.
4. **Integración de API**:
   - Asegúrate de implementar el controlador correspondiente en el Backend (`titan-pos-backend`) antes de llamarlo desde React.
   - Maneja siempre estados de carga (`loading`) y errores (`error`).

## 🎨 3. Estándares de UX/UI
- **Feedback Visual**: Toda acción de guardado/borrado debe mostrar un botón deshabilitado temporalmente (`disabled={loading}`) y cambiar el texto a "Guardando...".
- **Inputs Numéricos**: NUNCA utilices `<input type="number">` para valores monetarios o inventario. Utiliza el componente personalizado `<NumInput>` ubicado en `src/components/NumInput.tsx` (facilita la edición de decimales).
- **Notificaciones**: Utiliza el sistema de Toasts llamando a `const { push } = useNotifications();` tras completar o fallar una acción (en vez de `alert()`).
- **Modales**: Los formularios complejos deben abrirse en modales (`<div className="modal-backdrop">`) en lugar de redirigir a una página nueva, manteniendo el contexto del usuario.

## 🛠️ Comandos Frecuentes

// turbo
```bash
# Iniciar el servidor de desarrollo del Back Office
cd C:\Projects\Primera_aplicacion\titan-pos-webadmin
npm run dev
```

```bash
# Comprobar errores de tipado (TypeScript) sin compilar
npx tsc --noEmit
```

```bash
# Limpiar caché si hay problemas con módulos
rm -rf node_modules/.vite
npm run dev
```
