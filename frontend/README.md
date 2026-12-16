# Frontend

App móvil de EVM Project Tracker. Es un proyecto base de React Native creado con Expo y TypeScript: todavía no tiene pantallas, solo arranca y muestra el nombre de la app. Se diseña mobile first, pensando en teléfonos.

## Requisitos

- Node.js 24 y npm 11.
- Para ver la app, al menos una de estas opciones:
  - Un teléfono con la app Expo Go instalada, en la misma red que el computador.
  - Android Studio con un emulador de Android configurado.
  - Xcode con un simulador de iOS (solo en macOS).

## Instalación

Desde la carpeta `frontend`:

```bash
npm install
```

## Iniciar el servidor de desarrollo

```bash
npm start
```

El comando ejecuta `expo start`, levanta Metro y muestra un código QR y un menú de atajos en la terminal.

## Abrir la app

Con el servidor de desarrollo corriendo:

| Destino | Cómo abrirla |
|---|---|
| Expo Go en un teléfono | Escanea el código QR con la app Expo Go en Android o con la cámara en iOS. |
| Emulador de Android | Inicia el emulador y presiona `a` en la terminal, o ejecuta `npm run android`. |
| Simulador de iOS | Presiona `i` en la terminal, o ejecuta `npm run ios`. |

Expo Go debe ser compatible con la versión del SDK de Expo del proyecto, que está en `package.json`.

## Verificación

```bash
npx tsc --noEmit
npx expo-doctor
```

El primero revisa los tipos de TypeScript. El segundo revisa que las dependencias y la configuración de Expo sean consistentes.

## Estructura

| Archivo | Contenido |
|---|---|
| `App.tsx` | Componente raíz de la app. |
| `index.ts` | Punto de entrada: registra el componente raíz. |
| `app.json` | Configuración de Expo: nombre, íconos y orientación. |
| `assets/` | Íconos e imagen de arranque. |

Las librerías de navegación, estado y gráficas aún no están decididas y no se han instalado.
