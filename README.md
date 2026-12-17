# EVM Project Tracker

Herramienta para registrar el avance de las actividades de un proyecto y calcular sus indicadores de Valor Ganado (Earned Value Management, EVM).

## Cómo levantar el proyecto

### Requisitos

- Docker, en ejecución.
- Node.js 24 y npm 11.
- `make`.
- Para la app: Android Studio con el SDK de Android y un emulador creado. El `Makefile` busca el SDK en `~/Library/Android/sdk`, la ruta de macOS; en otro sistema se indica con `ANDROID_HOME`. Usa el emulador `Pixel_5_API_34`; otro se elige con `make frontend AVD=<nombre>`.

### Pasos

Desde la raíz del repositorio:

1. `make install`: instala las dependencias de backend y frontend, y crea `backend/.env` y `frontend/.env` a partir de los `.env.example`. Los valores de ejemplo sirven tal cual para correr en local con el emulador de Android.
2. `make up`: levanta MongoDB y el API en contenedores de Docker y espera a que estén listos. El API queda en `http://localhost:3000` y su documentación en `http://localhost:3000/api-docs`.
3. `make frontend`: arranca el emulador si no está corriendo, espera a que inicie y abre la app con Expo. Se queda en primer plano y se detiene con Ctrl+C.
4. `make stop`: al terminar, detiene los contenedores, conservando los datos, y apaga el emulador.

Para desarrollar el backend se usa `make backend` en lugar de `make up`: levanta solo MongoDB en Docker y corre el API en la máquina, que se reinicia al guardar un archivo. Los dos usan el puerto 3000, así que se usa uno u otro.

### Configuración de la app

La app lee dos variables de `frontend/.env`. Expo las lee al arrancar el servidor de desarrollo: después de cambiarlas hay que reiniciar `make frontend`.

| Variable | Valor de ejemplo | Para qué |
|---|---|---|
| `EXPO_PUBLIC_API_URL` | `http://10.0.2.2:3000` | Dirección del API. `10.0.2.2` es la computadora vista desde el emulador de Android. En un teléfono físico va la dirección de la computadora en la red local. |
| `EXPO_PUBLIC_USE_SAMPLE_DATA` | `false` | Con `true`, la app muestra los datos de ejemplo del contrato y no llama al API. |

### Pruebas

| Qué | Comando |
|---|---|
| Pruebas unitarias del backend y cobertura de la capa de dominio | `make coverage` |
| Pruebas e2e del backend, contra MongoDB (levantado con `make db` o `make up`) | `npm --prefix backend run test:e2e` |
| Pruebas del frontend | `npm --prefix frontend test` |
| Linter y código repetido | `npm --prefix backend run lint` y `npm --prefix frontend run lint` |
| Tipos, incluidas las pruebas | `npm --prefix backend run typecheck` y `npm --prefix frontend run typecheck` |

El detalle de cada proyecto está en [`backend/README.md`](backend/README.md) y [`frontend/README.md`](frontend/README.md).

## Comandos del Makefile

El `Makefile` de la raíz reúne los comandos. `make` sin argumentos los lista.

| Comando | Qué hace |
|---|---|
| `make install` | Instala las dependencias de backend y frontend, y crea los `.env` que falten a partir de los `.env.example`. |
| `make backend` | Levanta MongoDB, espera a que esté listo y arranca el API en el puerto 3000. Se reinicia al guardar un archivo. |
| `make backend-debug` | Igual, con el depurador en el puerto 9229, para conectarse desde Zed. |
| `make coverage` | Corre las pruebas unitarias del backend y muestra la cobertura de la capa de dominio (`src/projects/domain`), archivo por archivo. Falla si alguna cifra baja del 80%. El detalle, línea por línea, queda en `backend/coverage/index.html`. |
| `make frontend` | Arranca el emulador si no está corriendo, espera a que inicie y abre la app con Expo. |
| `make up` | Levanta en contenedores de Docker MongoDB y el backend, construido con el código actual. Es la forma de correr la solución completa sin instalar Node. |
| `make stop` | Detiene los contenedores, conservando los datos, y apaga el emulador. |

`make backend` y `make frontend` se quedan en primer plano: corre cada uno en su propia terminal y detenlo con Ctrl+C. `make frontend` funciona con `make backend` o con `make up`.

## Contenedores

`docker-compose.yml` define dos servicios, cada uno en su contenedor:

- `mongodb`: la base de datos.
- `backend`: el API, construido con `backend/Dockerfile`. Llega a la base por la red de Docker, en `mongodb://mongodb:27017/evm_project_tracker`, y publica el puerto 3000. La imagen lleva una copia de `docs/openapi.yaml`, que Compose le pasa como un segundo contexto de construcción, para servir la documentación.

Con el API corriendo, en contenedor o con `make backend`, la documentación está en `http://localhost:3000/api-docs` (Swagger UI). El contrato también se descarga en `/api-docs-json` y `/api-docs-yaml`.

La app móvil no va en un contenedor: es el cliente del API y corre en el teléfono o en el emulador.

| Acción | Comando |
|---|---|
| Levantar la solución completa | `docker compose up -d --build` |
| Levantar solo MongoDB, para desarrollar | `docker compose up -d mongodb` |
| Ver si está listo | `docker compose ps` (la columna de estado dice `healthy`) |
| Detener y conservar los datos | `docker compose down` |
| Detener y borrar los datos | `docker compose down -v` |

- Desde la computadora, MongoDB escucha en `mongodb://localhost:27017`. La base de datos se llama `evm_project_tracker`.
- La primera vez que arranca con el volumen vacío ejecuta `infra/mongo-init/01-create-collections.js`, que crea la colección `projects`. Es la única colección: cada proyecto es un documento con sus actividades y sus registros de avance adentro.
- Los datos viven en el volumen `mongodb-data`, así que sobreviven a reiniciar el contenedor.
- Es un entorno local, sin usuario ni contraseña. No sirve para producción.

## Documentos del repositorio

| Archivo | Contenido |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Reglas del repositorio y decisiones tomadas. |
| [`AI_PROCESS.md`](AI_PROCESS.md) | Cómo se usó la IA en el ejercicio. |
| [`docs/openapi.yaml`](docs/openapi.yaml) | Contrato del API. Con el API corriendo se ve en `/api-docs`. |
| [`docs/PROMPTS_LOG.md`](docs/PROMPTS_LOG.md) | Los prompts enviados a la IA, textuales y en orden. |

## Modelo de métricas EVM

Las métricas no son independientes: cada una se calcula a partir de otras. Esta sección define ese orden, porque de él salen tanto el orden de cálculo como los casos borde.

### Jerarquía y dependencias

```mermaid
flowchart TD
    subgraph N0["Nivel 0: datos ingresados"]
        CUT["Fecha de corte (fecha actual)"]
        DATES["Fecha de inicio y fin"]
        BAC["BAC"]
        PCT["% completado"]
        AC["AC"]
    end

    subgraph N1["Nivel 1"]
        PLAN["% planificado"]
    end

    subgraph N2["Nivel 2: valores"]
        PV["PV"]
        EV["EV"]
    end

    subgraph N3["Nivel 3: variaciones e índices"]
        CV["CV"]
        SV["SV"]
        CPI["CPI"]
        SPI["SPI"]
    end

    subgraph N4["Nivel 4"]
        EAC["EAC"]
    end

    subgraph N5["Nivel 5"]
        VAC["VAC"]
    end

    CUT --> PLAN
    DATES --> PLAN
    PLAN --> PV
    BAC --> PV
    PCT --> EV
    BAC --> EV
    EV --> CV
    AC --> CV
    EV --> SV
    PV --> SV
    EV --> CPI
    AC --> CPI
    EV --> SPI
    PV --> SPI
    BAC --> EAC
    CPI --> EAC
    BAC --> VAC
    EAC --> VAC
```

| Nivel | Métrica | Fórmula | Depende de | Puede no estar disponible |
|---|---|---|---|---|
| 0 | BAC, fecha de inicio, fecha de fin | Ingresados por actividad al crearla. Son su línea base: no se pueden cambiar después. Si cambian, es otra actividad | — | No |
| 0 | % completado, AC | Ingresados por actividad. Cada actualización se guarda como un registro nuevo con su fecha; el valor vigente es el del último registro | — | No |
| 0 | Fecha de corte | No se ingresa ni se guarda: es la fecha actual en el momento de la consulta | — | No |
| 0 | Fecha de última actualización | Es la fecha del último registro de avance. La pone el sistema al crear la actividad y en cada actualización; corregir un registro no la cambia. Es informativa: no entra en ninguna fórmula | — | No |
| 0 | Fecha de inicio y fecha de fin del proyecto | Ingresadas por proyecto. Delimitan el rango en el que caben sus actividades; no entran en ninguna fórmula | — | No |
| 1 | % planificado | (corte − inicio) / (fin − inicio), limitado entre 0 y 1 | Fechas, fecha de corte | No |
| 2 | PV — Planned Value | % planificado × BAC | % planificado, BAC | No |
| 2 | EV — Earned Value | % completado × BAC | % completado, BAC | No |
| 3 | CV — Cost Variance | EV − AC | EV, AC | No |
| 3 | SV — Schedule Variance | EV − PV | EV, PV | No |
| 3 | CPI — Cost Performance Index | EV / AC | EV, AC | Sí, si AC = 0 |
| 3 | SPI — Schedule Performance Index | EV / PV | EV, PV | Sí, si PV = 0 |
| 4 | EAC — Estimate at Completion | BAC / CPI | BAC, CPI | Sí, si CPI no está disponible o es 0 |
| 5 | VAC — Variance at Completion | BAC − EAC | BAC, EAC | Sí, si EAC no está disponible |

La interpretación de costo depende del CPI y la de cronograma del SPI.

### Reglas que salen de la jerarquía

1. **Solo las divisiones pueden fallar.** Las métricas hasta el nivel 2 y las variaciones (CV, SV) son productos y restas: siempre tienen valor. Los únicos puntos de falla son las tres divisiones: CPI, SPI y EAC.
2. **Lo no disponible se propaga hacia abajo.** Si una métrica no está disponible, tampoco lo están las que dependen de ella. La cadena de costo es CPI → EAC → VAC. El SPI no tiene dependientes.
3. **Costo y cronograma son ramas separadas.** Un SPI no disponible no afecta al CPI, EAC ni VAC, y viceversa. Solo comparten el EV.
4. **Un índice en 0 es un valor, no una ausencia.** CPI = 0 significa que se gastó sin lograr avance: se reporta como sobre presupuesto. Lo que deja de estar disponible es el EAC, porque dividiría por 0.

### Situaciones borde

Cada situación es una combinación de valores en los niveles 0 a 2 que corta una rama del grafo.

| Situación | Significado | CPI | EAC y VAC | SPI |
|---|---|---|---|---|
| AC = 0 y EV = 0 | La actividad no ha empezado | No disponible | No disponibles | Según PV |
| AC = 0 y EV > 0 | Hay avance sin costo registrado | No disponible | No disponibles | Según PV |
| EV = 0 y AC > 0 | Se gastó sin lograr avance | 0 | No disponibles | 0 si PV > 0 |
| PV = 0 y EV = 0 | Aún no debía empezar y no empezó | Según AC | Según CPI | No disponible |
| PV = 0 y EV > 0 | Empezó antes de lo planeado | Según AC | Según CPI | No disponible |
| Proyecto sin actividades | No hay datos | No disponible | No disponibles | No disponible |

PV = 0 ocurre cuando la fecha de corte es anterior o igual a la fecha de inicio de la actividad.

Cada fila tiene una prueba unitaria con su mismo nombre, dentro del bloque `README edge cases ("Situaciones borde")`. Las cinco primeras están en `backend/test/unit/projects/domain/evm/internal/derive-metrics.spec.ts` y el proyecto sin actividades en `backend/test/unit/projects/domain/evm/evaluate-project.spec.ts`. Si una fila cambia, su prueba cambia con ella.

### Representación de lo no disponible

- El API devuelve `null` en la métrica numérica. Nunca devuelve `0`, `Infinity` ni texto en un campo numérico.
- La interpretación viaja en un campo aparte con un estado propio para este caso, distinto de los estados de bueno, neutro y malo.
- La interfaz muestra ese estado como "N/A", sin color de alerta.

### Consolidado por proyecto

El proyecto no promedia los indicadores de sus actividades. Suma los valores de los niveles 0 y 2 y vuelve a aplicar la jerarquía desde el nivel 3:

1. BAC, PV, EV y AC del proyecto son la suma de los de sus actividades.
2. CV, SV, CPI, SPI, EAC y VAC se calculan sobre esas sumas con las mismas fórmulas y las mismas reglas.

Por eso una actividad con métricas no disponibles no rompe el consolidado: aporta sus valores a las sumas. El CPI del proyecto solo deja de estar disponible si el AC total es 0, y el SPI si el PV total es 0.

### Datos inválidos

Estos valores se rechazan al validar la entrada y no llegan al cálculo:

- BAC menor o igual a 0.
- % completado fuera del rango de 0 a 100.
- AC negativo.
- Fecha de fin anterior o igual a la fecha de inicio, en la actividad o en el proyecto.
- Actividad con fecha de inicio o de fin fuera del rango de fechas de su proyecto.
