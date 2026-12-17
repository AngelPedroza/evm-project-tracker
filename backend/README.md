# Backend

API del proyecto, construida con NestJS, TypeScript y MongoDB. Gestiona proyectos, actividades y registros de avance, y calcula los indicadores EVM al leer.

Para levantarla junto con la app, sigue "Cómo levantar el proyecto" en el [`README.md`](../README.md) de la raíz.

Las reglas del repositorio están en [`AGENTS.md`](../AGENTS.md), en la raíz.

## Requisitos

- Node.js 24. Las herramientas de generación de código de NestJS piden la versión 24.15 o superior; con una versión 24 anterior `npm` muestra una advertencia `EBADENGINE` al instalar, pero el proyecto compila, arranca y pasa las pruebas.
- npm 11.

## Instalación

Todos los comandos se ejecutan desde la carpeta `backend`.

```bash
npm install
cp .env.example .env
```

## Variables de entorno

| Variable | Obligatoria | Valor por defecto | Para qué |
|---|---|---|---|
| `MONGODB_URI` | Sí | — | Dirección de MongoDB. En local: `mongodb://localhost:27017/evm_project_tracker`. |
| `PORT` | No | `3000` | Puerto en el que escucha el API. |

Se leen del archivo `.env` y se validan al arrancar. Si falta `MONGODB_URI` o no es una dirección de MongoDB, la aplicación no arranca y el error nombra la variable. El archivo `.env` no se sube al repositorio.

## Ejecutar en modo desarrollo

MongoDB tiene que estar corriendo. Desde la raíz del repositorio:

```bash
docker compose up -d mongodb
```

Luego, desde `backend`:

```bash
npm run start:dev
```

El servidor se reinicia solo cuando cambia un archivo. Si MongoDB no responde al arrancar, el backend registra el error (`Unable to connect to the database`) y termina en unos 5 segundos con código 1, en vez de quedarse vivo sin abrir el puerto. La documentación del API queda en `http://localhost:3000/api-docs`: es Swagger UI sobre el contrato `docs/openapi.yaml`, tal como está escrito.

## Pruebas unitarias

```bash
npm test
```

Las pruebas unitarias están en `test/unit` y repiten la estructura de `src`: `test/unit/<ruta>.spec.ts` prueba `src/<ruta>.ts`. Por ejemplo, `test/unit/projects/domain/evm/internal/derive-metrics.spec.ts` prueba `src/projects/domain/evm/internal/derive-metrics.ts`. El repositorio en memoria, el reloj fijo, el generador de ids y los datos de ejemplo están en `test/unit/support`.

Para ver la cobertura de la capa de negocio, `src/projects/domain`:

```bash
npm run test:cov
```

El comando falla si la cobertura de líneas, instrucciones, funciones o ramas baja del 80%.

## Pruebas e2e

```bash
npm run test:e2e
```

Las pruebas e2e están en `test/e2e`, en archivos `*.e2e-spec.ts`, y también repiten la estructura de `src` según el archivo que ejercitan. La prueba de cada endpoint va en la carpeta de su controlador y lleva el nombre de su operationId: `test/e2e/projects/infrastructure/http/projects.controller/get-project.e2e-spec.ts` prueba `GET /projects/:id`. Levantan la aplicación en memoria y se conectan al MongoDB del contenedor, así que hace falta `make db`. Usan su propia base de datos, `evm_project_tracker_test`, para no tocar los datos de desarrollo.

## Depurar con Zed

`.zed/debug.json`, en la raíz del repositorio, trae cuatro configuraciones. Abre la raíz del repositorio en Zed, abre el panel de depuración y elige una. La primera levanta MongoDB por su cuenta; las demás lo necesitan corriendo (`make db`).

| Configuración | Qué hace |
|---|---|
| Backend: compilar y depurar el API | Levanta MongoDB (`make db`), compila (`make backend-build`) y arranca `dist/main.js` con el depurador. Los puntos de interrupción se ponen en los `.ts` de `src`. |
| Backend: conectarse a npm run start:debug | Se conecta al puerto 9229 de un `npm run start:debug` que ya esté corriendo, y se vuelve a conectar cada vez que el servidor se reinicia. |
| Backend: depurar la prueba unitaria abierta | Corre con Vitest solo el archivo `*.spec.ts` que tienes abierto. |
| Backend: depurar la prueba e2e abierta | Igual, con el archivo `*.e2e-spec.ts` abierto y la configuración de e2e. |

Las dos primeras usan el puerto del API (3000): si ya hay otro backend corriendo, detenlo antes.

## Lint, tipos y formato

```bash
npm run lint
npm run typecheck
npm run format
```

`npm run lint` corre oxlint, con su configuración en `.oxlintrc.json`, que falla también con advertencias, y después jscpd, que falla si encuentra código repetido (configuración en `.jscpd.json`). `npm run typecheck` revisa los tipos de `src` y de `test` con `tsc --noEmit`: hace falta porque `nest build` no compila las pruebas y Vitest las ejecuta sin revisar sus tipos. El formato lo aplica Prettier con la configuración de `.prettierrc`.

## Compilar

```bash
npm run build
```

El resultado queda en `dist`. Para ejecutar la versión compilada:

```bash
npm run start:prod
```

## Estructura

El código sigue DDD y arquitectura hexagonal. Las dependencias van en una sola dirección: `infrastructure` usa `application`, y `application` usa `domain`.

| Carpeta | Contenido |
|---|---|
| `src/config/` | Esquema de las variables de entorno. |
| `src/projects/domain/` | Entidades, errores de negocio y el cálculo EVM en `evm/`. Sin NestJS ni Mongoose. |
| `src/projects/application/` | Un caso de uso por endpoint en `use-cases/` y los puertos en `ports/`. |
| `src/projects/infrastructure/http/` | Controladores, esquemas de entrada, presentadores y filtro de errores. |
| `src/projects/infrastructure/persistence/` | Esquemas de Mongoose, mapeador y repositorio. |
| `test/unit/` | Pruebas unitarias. Repiten la estructura de `src`. |
| `test/e2e/` | Pruebas e2e contra MongoDB. Repiten la estructura de `src`. |

## Librerías

| Para qué | Librería |
|---|---|
| Acceso a MongoDB | `mongoose` y `@nestjs/mongoose` |
| Variables de entorno | `@nestjs/config` |
| Validación de entrada y de variables | `zod` |

## Notas sobre el proyecto

- El proyecto usa módulos ES: las importaciones relativas terminan en `.js` aunque el archivo fuente sea `.ts`.
- Las pruebas corren con Vitest, que es el ejecutor que instala la plantilla actual de NestJS.
