# Backend

API del proyecto, construida con NestJS y TypeScript. Por ahora es un proyecto base: arranca localmente y expone un único endpoint de ejemplo (`GET /`). Los endpoints de proyectos, actividades e indicadores EVM se agregan en tareas posteriores.

Las reglas del repositorio están en [`AGENTS.md`](../AGENTS.md), en la raíz.

## Requisitos

- Node.js 24. Las herramientas de generación de código de NestJS piden la versión 24.15 o superior; con una versión 24 anterior `npm` muestra una advertencia `EBADENGINE` al instalar, pero el proyecto compila, arranca y pasa las pruebas.
- npm 11.

## Instalación

Todos los comandos se ejecutan desde la carpeta `backend`.

```bash
npm install
```

## Ejecutar en modo desarrollo

```bash
npm run start:dev
```

El servidor se reinicia solo cuando cambia un archivo. Escucha en el puerto `3000`. Para usar otro puerto se define la variable de entorno `PORT`:

```bash
PORT=3001 npm run start:dev
```

Para comprobar que responde:

```bash
curl http://localhost:3000/
```

La respuesta esperada es `Hello World!` con código `200`.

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

Las pruebas e2e están en la carpeta `test`, en archivos `*.e2e-spec.ts`. Levantan la aplicación en memoria, así que no hace falta tener el servidor corriendo.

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

## Notas sobre el proyecto

- El proyecto usa módulos ES: las importaciones relativas terminan en `.js` aunque el archivo fuente sea `.ts`.
- Las pruebas corren con Vitest, que es el ejecutor que instala la plantilla actual de NestJS.
