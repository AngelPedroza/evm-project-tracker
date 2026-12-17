# Backend

API del proyecto, construida con NestJS y TypeScript. Tiene el entorno listo: configuración, conexión a MongoDB, estructura de carpetas y pruebas. Los endpoints de proyectos, actividades e indicadores EVM se agregan en tareas posteriores.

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
docker compose up -d
```

Luego, desde `backend`:

```bash
npm run start:dev
```

El servidor se reinicia solo cuando cambia un archivo.

## Pruebas unitarias

```bash
npm test
```

Las pruebas unitarias viven junto al código, en archivos `*.spec.ts` dentro de `src`. Para ver la cobertura:

```bash
npm run test:cov
```

## Pruebas e2e

```bash
npm run test:e2e
```

Las pruebas e2e están en la carpeta `test`, en archivos `*.e2e-spec.ts`. Levantan la aplicación en memoria y se conectan al MongoDB del contenedor, así que hace falta `docker compose up -d`. Usan su propia base de datos, `evm_project_tracker_test`, para no tocar los datos de desarrollo.

## Lint y formato

```bash
npm run lint
npm run format
```

El linter es oxlint y su configuración está en `.oxlintrc.json`. El formato lo aplica Prettier con la configuración de `.prettierrc`.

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
| `test/` | Pruebas e2e contra MongoDB. |

## Librerías

| Para qué | Librería |
|---|---|
| Acceso a MongoDB | `mongoose` y `@nestjs/mongoose` |
| Variables de entorno | `@nestjs/config` |
| Validación de entrada y de variables | `zod` |

## Notas sobre el proyecto

- El proyecto usa módulos ES: las importaciones relativas terminan en `.js` aunque el archivo fuente sea `.ts`.
- Las pruebas corren con Vitest, que es el ejecutor que instala la plantilla actual de NestJS.
