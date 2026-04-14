# 🚀 Titan POS: Visión General y Orientación del Proyecto

## 📌 1. Visión y Origen (El "Por Qué")
**Titan POS** nace con una visión clara: construir un ecosistema de Punto de Venta (PTV / POS) de clase mundial que iguale y supere las capacidades de **Loyverse POS**, pero con una diferencia fundamental: **100% libre de suscripciones y completamente dueño de sus datos**. 

La referencia principal (Loyverse PTV) es conocida por su facilidad de uso, su modelo freemium y su fiabilidad offline. Titan POS toma esta filosofía de diseño intuitivo y arquitectura resiliente, pero elimina los muros de pago para funciones avanzadas (como gestión avanzada de inventario o control de empleados) ofreciendo un software completo y sin ataduras comerciales continuas.

## 🎯 2. Objetivos Principales
1. **Cero Suscripciones**: Todas las funcionalidades "Premium" habituales (control de stock avanzado, reportes en tiempo real, control de empleados) son nativas y gratuitas.
2. **Offline-First (Primero sin conexión)**: La aplicación móvil debe poder realizar ventas, aplicar descuentos y cobrar sin depender de una conexión a internet, sincronizando automáticamente en segundo plano cuando la red regrese.
3. **Escalabilidad**: Soportar múltiples tiendas, cajas y miles de productos sin degradación de rendimiento.
4. **UX Premium**: Una interfaz moderna, rápida y muy fácil de entrenar para nuevos cajeros.

---

## 🏗️ 3. Arquitectura del Sistema (El "Cómo")

El ecosistema de Titan POS se divide en tres componentes principales:

### 📱 A. Aplicación Móvil (Punto de Venta / Terminal)
La herramienta que utilizan los cajeros y vendedores en el día a día.
*   **Tecnología**: React Native CLI + TypeScript.
*   **Base de Datos Local**: WatermelonDB (Optimizado para sincronización y rendimiento en hardware antiguo).
*   **Enfoque**: Rapidez de cobro, integración con hardware local (impresoras Bluetooth/Red, escáneres de código de barras), modo oscuro/claro y soporte Offline robusto.

### 🌐 B. Back Office (Web Admin)
El panel de control para dueños y administradores.
*   **Tecnología**: React + Vite + TypeScript.
*   **Enfoque**: Dashboards en tiempo real, gestión masiva de inventario (Artículos, Modificadores, Compuestos), configuración de tiendas, empleados, impuestos y diseño de recibos impresos.

### ⚙️ C. Backend (Cerebro Central / Nube Local)
El servidor que orquesta la sincronización, guarda la base de datos maestra y expone la API.
*   **Tecnología**: NestJS (Node.js) + TypeScript.
*   **Base de Datos**: PostgreSQL (con Prisma ORM).
*   **Enfoque**: API REST protegida con JWT, WebSockets (`socket.io`) para notificaciones en tiempo real, persistencia de archivos (imágenes/logos), y motor de resolución de conflictos para la sincronización offlline de las cajas.

---

## 🧩 4. Módulos y Funcionalidad Actuales

### 🛒 4.1. Catálogo e Inventario
*   **Artículos Simples y Compuestos**: Soporte para productos individuales y productos formados por ingredientes (controlando el stock de materias primas).
*   **Modificadores**: Grupos de extras o variaciones personalizables al momento de vender (ej. "Sin cebolla", "Queso Extra +$1.00").
*   **Categorías y Representación Visual**: Asignación de colores, formas e imágenes reales para facilitar la búsqueda en el POS.
*   **Rastreo de Stock**: Alertas de stock bajo configurables por tienda.

### 💳 4.2. Ventas y Recibos
*   **Recibos Configurables**: Sistema avanzado en el Web Admin para habilitar/deshabilitar, reordenar y personalizar cada una de las 22 secciones de un ticket impreso, incluyendo logotipos, cabeceras personalizadas y códigos QR.
*   **Impuestos**: Tasas aplicables dinámicamente.

### 🧑‍💼 4.3. Usuarios y Roles
*   Auth JWT segura. Roles diferenciados entre Propietarios (acceso total al Back Office) y Cajeros (acceso limitado a la app).

---

## 🚀 5. Roadmap Futuro (Hacia dónde vamos)
1.  **Motor de Sincronización (WatermelonDB Sync)**: Implementar la lógica bidireccional entre la App React Native y NestJS para el modo 100% offline.
2.  **App Móvil UI**: Terminar la pantalla de cobro principal (Grid de productos, carrito dinámico, pasarela de pago simulada).
3.  **App Móvil Hardware**: Integrar módulos nativos para impresión térmica ESC/POS por Bluetooth.
4.  **Back Office Reportes**: Crear gráficos interactivos para ventas, horas pico y rentabilidad de inventario.
