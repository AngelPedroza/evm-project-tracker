---
paths:
  - "backend/**"
---

# Arquitectura del backend

Aplica a toda tarea que cree o cambie archivos dentro de `backend/`. Si una tarea no se puede hacer sin romper una de estas reglas, detente y consúltalo: no la rompas por tu cuenta.

El backend sigue DDD y arquitectura hexagonal, con un caso de uso por endpoint.

El código vive en `backend/src/projects`, en tres capas con una sola dirección de dependencias:

```
infrastructure  →  application  →  domain
(HTTP y MongoDB)   (casos de uso)   (entidades y cálculo)
```

| Capa | Carpeta | Contenido |
|---|---|---|
| Dominio | `domain/` | Entidades `Project`, `Activity` y `ProgressUpdate`, errores de negocio y el cálculo EVM en `domain/evm/`. No importa NestJS ni Mongoose. |
| Aplicación | `application/` | Un caso de uso por endpoint en `use-cases/` y los puertos en `ports/`: `ProjectRepository`, `Clock` e `IdGenerator`. No importa nada de `infrastructure`. |
| Infraestructura | `infrastructure/` | `http/` (controladores, esquemas de entrada, presentadores y filtro de errores) y `persistence/` (esquemas de Mongoose, mapeador y repositorio). |

Reglas:

- `Project` es la raíz del agregado. Todo cambio a una actividad o a un avance entra por un método de `Project`.
- El BAC y las fechas de una actividad son de solo lectura en la entidad.
- Las entidades no generan su `id`: lo reciben del puerto `IdGenerator`.
- Un caso de uso es una clase con un método `execute`. Carga el agregado, le pide el cambio o la evaluación y guarda. No tiene fórmulas ni reglas.
- El cálculo tiene un solo punto de entrada, `project.evaluate(cutoff)`, y otro para la curva, `project.plannedValueCurve()`. Las entidades no tienen fórmulas: eligen sus datos y delegan en las funciones puras de `domain/evm/`. Las piezas de `domain/evm/internal/` no se importan desde fuera de `domain/evm/`, salvo desde su propia prueba unitaria.
- La fecha de corte la da el puerto `Clock`. El dominio nunca lee la fecha del sistema.
- Las entidades no salen de la capa de aplicación. Los casos de uso de lectura devuelven una evaluación en datos planos y un presentador la convierte en la respuesta del contrato.
- El dominio lanza errores propios. Un filtro los traduce a 400, 404 o 409. El dominio no conoce HTTP.
- Las escrituras cargan, cambian y guardan con control de versión: el repositorio guarda solo si nadie cambió el proyecto desde que se cargó. Si hubo un cambio, queda la escritura que se guardó primero y la otra falla con `ConcurrencyConflict`, que el API responde con 409. El servidor no reintenta: el cliente vuelve a leer el proyecto y reenvía el cambio. Así dos peticiones simultáneas no se pisan.
- Los casos de uso se prueban con un repositorio en memoria y un reloj fijo, que están en `test/unit/support/`. El repositorio de Mongoose y los endpoints se prueban contra una base MongoDB real.

## Dónde va cada archivo

```
backend/src/projects/
├── domain/
│   ├── project.ts, activity.ts, progress-update.ts
│   ├── errors.ts
│   └── evm/
│       ├── evaluate-project.ts        único punto de entrada del cálculo
│       ├── evaluate-activity.ts
│       ├── planned-value-curve.ts
│       └── internal/                  safe-divide, planned-percent, base-values, derive-metrics, interpret
├── application/
│   ├── ports/                         project-repository, clock, id-generator
│   └── use-cases/                     un archivo por endpoint, con el nombre de su operationId
└── infrastructure/
    ├── http/                          controladores, dto/, presenters/, filtro de errores
    └── persistence/                   schemas/, mapeador y repositorio de Mongoose
```

Las pruebas no van en `src`. Viven en `backend/test`, en dos carpetas que repiten la estructura de `src`, para que el nombre diga qué archivo se prueba:

```
backend/test/
├── unit/                              *.spec.ts: test/unit/<ruta>.spec.ts prueba src/<ruta>.ts
│   ├── config/, projects/             mismas carpetas que src
│   └── support/                       repositorio en memoria, reloj fijo, generador de ids y datos de ejemplo
└── e2e/                               *.e2e-spec.ts, contra MongoDB
    ├── projects/infrastructure/http/
    │   ├── <controlador>/             una prueba por endpoint, con el nombre de su operationId
    │   └── http.providers.e2e-spec.ts filtros de errores y validación de la entrada
    ├── projects/infrastructure/persistence/   repositorio y esquema de Mongoose
    └── support/                       la aplicación de prueba
```

`npm test` corre `test/unit`. `npm run test:cov` mide la cobertura de `src/projects/domain` y falla por debajo del 80%. `npm run test:e2e` corre `test/e2e`.

## Antes de dar una tarea por terminada

- Ningún archivo de `domain/` importa NestJS, Mongoose ni nada de `application/` o `infrastructure/`.
- Ningún archivo de `application/` importa nada de `infrastructure/`.
- Ningún controlador tiene reglas ni cálculo: recibe, llama a `execute` y responde.
- Ninguna fórmula EVM está fuera de `domain/evm/`.
- La respuesta de cada endpoint coincide con `docs/openapi.yaml`. Si el endpoint cambia, el contrato cambia en la misma rama.
- Las importaciones relativas terminan en `.js`: el proyecto usa módulos ES.
- `npm test`, `npm run lint`, `npm run typecheck` y `npm run build` pasan. `typecheck` es el único que revisa los tipos de las pruebas. Si la tarea toca persistencia o HTTP, también `npm run test:e2e`, con MongoDB arriba (`docker compose up -d mongodb`).
