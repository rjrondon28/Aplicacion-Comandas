---
description: Guía de Desarrollo y Workflow para la App Móvil (PTV) de Titan POS
---

# 📱 Titan POS: Workflow de Desarrollo de la App (Mobile PTV)

Este workflow define la estrategia de desarrollo para el Punto de Venta Móvil de Titan POS, el núcleo del ecosistema Offline-First.

## 🏗️ 1. Arquitectura y Stack
- **Framework**: React Native CLI (NO Expo, para garantizar control nativo de compatibilidad API 23+).
- **Lenguaje**: TypeScript.
- **Base de Datos Local**: WatermelonDB (Optimizado paras listas masivas y sincronización reactiva).
- **UI**: React Native Elements / NativeWind (Tailwind) o Estilos nativos de StyleSheet optimizados.

## 🔄 2. Filosofía Offline-First (Regla de Oro)

**La aplicación móvil NUNCA debe hacer peticiones HTTP directas al backend al procesar una venta o producto.**

1. Toda acción de lectura (ver catálogo) o escritura (generar venta) se hace contra la base de datos local de SQLite (WatermelonDB).
2. La interfaz de usuario (**UI**) reacciona instantáneamente (0 latencia) a los cambios locales en BD.
3. Un proceso en segundo plano (Motor de Sincronización) se encarga de empaquetar los cambios locales (`created`, `updated`, `deleted`) y enviarlos al NestJS backend cuando haya conexión.

## 🧩 3. Flujo Base de Diseño de Funcionalidades

1. **Definir el Modelo Local**: 
   Cada tabla del backend (`Category`, `Item`, `Receipt`) debe tener un modelo espejo en WatermelonDB (`src/models/`).
2. **Definir Rutas**: 
   Manejar navegación Stack/Draw/Tab mediante `react-navigation`.
3. **Sincronización (`src/sync/`)**:
   - Implementar `synchronize()` llamando al endpoint `/sync` del backend.
   - El backend devuelve qué cambió desde el `lastPulledAt` y el mobile empuja lo que haya cambiado localmente.

## 🖨️ 4. Hardware Integrations (Bluetooth & Cámara)
- **Escáner**: Uso de API de cámara nativa para detección instantánea de códigos de barras / QR sin pulsar botones extra.
- **Impresoras Térmicas**: Uso de librerías tipo `react-native-esc-pos-printer` o `react-native-bluetooth-classic` para buscar, conectar y enviar comandos ESC/POS puros (textos, arrays de bits para el logo de la tienda, y el corte de papel).

## 🛠️ Comandos Frecuentes

```bash
# Iniciar Metro Bundler limpiando caché
cd C:\Projects\Primera_aplicacion\TitanPOS
npx react-native start --reset-cache
```

```bash
# Compilar e instalar en emulador / dispositivo físico conectado
npx react-native run-android
```

```bash
# Ver registro de errores nativos / crash en Android
adb logcat *:S ReactNative:V ReactNativeJS:V
```
