# Frontend

App móvil de EVM Project Tracker, hecha con React Native, Expo y TypeScript. Lista, crea y edita proyectos y actividades, registra su avance y muestra los indicadores EVM que calcula el API. Se diseña mobile first, pensando en teléfonos.

Para levantarla junto con el backend, sigue "Cómo levantar el proyecto" en el [`README.md`](../README.md) de la raíz.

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

| Destino                | Cómo abrirla                                                                   |
| ---------------------- | ------------------------------------------------------------------------------ |
| Expo Go en un teléfono | Escanea el código QR con la app Expo Go en Android o con la cámara en iOS.     |
| Emulador de Android    | Inicia el emulador y presiona `a` en la terminal, o ejecuta `npm run android`. |
| Simulador de iOS       | Presiona `i` en la terminal, o ejecuta `npm run ios`.                          |

Expo Go debe ser compatible con la versión del SDK de Expo del proyecto, que está en `package.json`.

## Verificación

```bash
npm test
npm run typecheck
npm run lint
npx expo-doctor
```

El primero ejecuta las pruebas con Jest. El segundo revisa los tipos de TypeScript. El tercero corre oxlint, con su configuración en `.oxlintrc.json`, que falla también con advertencias, y después jscpd, que falla si encuentra código repetido (configuración en `.jscpd.json`). El cuarto revisa que las dependencias y la configuración de Expo sean consistentes.

## Estructura

El código vive en `src`, organizado por features. Las dependencias van en una sola dirección: `app` usa `features`, y `features` usa `shared`. Las features no se importan entre sí.

| Carpeta                         | Contenido                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------------ |
| `src/app/`                      | Rutas de Expo Router. Cada archivo solo importa una pantalla de una feature.         |
| `src/features/projects/`        | Lista de proyectos, crear proyecto y editar proyecto.                                |
| `src/features/project-summary/` | Resumen del proyecto y sus vistas: en el tiempo, por actividad y tabla.              |
| `src/features/activities/`      | Pestaña de actividades, nueva actividad, actualizar avance y editar actividad.       |
| `src/shared/`                   | Lo común: cliente del API, hooks, componentes, campos de formulario, formato y tema. |
| `app.json`                      | Configuración de Expo: nombre, íconos, orientación y enrutador.                      |
| `assets/`                       | Íconos e imagen de arranque.                                                         |

Las pruebas van junto al archivo que prueban, con el sufijo `.test.ts` o `.test.tsx`. El alias `@/` apunta a `src`.

## Librerías

| Para qué                          | Librería                                              |
| --------------------------------- | ----------------------------------------------------- |
| Navegación                        | `expo-router`                                         |
| Gráficas                          | `react-native-gifted-charts`, con `react-native-svg`  |
| Calendario de los campos de fecha | `react-native-calendars`                              |
| Pruebas                           | `jest-expo`, `jest` y `@testing-library/react-native` |

La versión de `react-dom` está fijada en `overrides` de `package.json` para que coincida con la de `react`: Expo Router la trae de forma indirecta.

## Calendario

`react-native-calendars` solo dibuja la cuadrícula de días del calendario común (`src/shared/forms/CalendarDialog.tsx`). Cada día lo pinta `CalendarDay`. Lo demás es propio: el encabezado con la fecha elegida, las flechas, la lista de meses, la leyenda y los botones "Cancelar" y "Aceptar". Los nombres en español se configuran una sola vez en `src/shared/forms/calendarLocale.ts`.

Las fechas viajan como texto `AAAA-MM-DD`, igual que en el API. `DateField` nunca entrega un `Date` al formulario.
