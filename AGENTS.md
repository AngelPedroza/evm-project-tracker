# AGENTS.md

Reglas para cualquier agente de IA que trabaje en este repositorio. Aplican igual a un agente solo que a varios en paralelo.

## Contexto

Este proyecto es la prueba técnica de Ingeniero de Desarrollo de Trycore Colombia: una aplicación fullstack para gestionar proyectos y actividades y calcular sus indicadores de Valor Ganado (EVM).

- El enunciado completo está en `docs/Ingeniero_de_Desarrollo_Trycore_Colombia.pdf`. Es la fuente de verdad de los requisitos.
- El modelo de métricas, sus dependencias y sus casos borde están en `README.md`, sección "Modelo de métricas EVM". Es la fuente de verdad del dominio.
- La evaluación pesa más el video y `AI_PROCESS.md` que el código. El autor debe poder explicar todo lo que se construya sin leerlo: prefiere la solución simple y legible sobre la ingeniosa.

## Stack

Obligatorio según el enunciado. No se sustituye ninguna pieza.

| Capa | Tecnología |
|---|---|
| Backend | Node.js con NestJS y TypeScript |
| Base de datos | MongoDB |
| Frontend | React Native |
| API | REST, con enfoque de microservicios |

Valorado por el enunciado: OpenAPI/Swagger, Docker y Jira ya se incluyen. Pendiente de decidir si se incluye el pipeline CI/CD en Azure DevOps o Jenkins con secretos en Vault.

### Decisiones tomadas

- El frontend es una app móvil y se diseña mobile first: las pantallas se piensan para teléfono. El soporte de otros dispositivos se revisa después y no condiciona el diseño.
- El repositorio se separa en dos carpetas: `frontend` y `backend`. El `docker-compose.yml` de la raíz levanta MongoDB y el backend.
- La solución corre en contenedores Docker: `docker compose up -d --build` (o `make up`) levanta MongoDB y el backend, cada uno en su contenedor. Se comunican por la red de Docker: el backend llega a la base por el nombre del servicio, `mongodb`. La app móvil no va en un contenedor: es el cliente, corre en el teléfono o en el emulador y en producción se instala como APK. En desarrollo, `make db` levanta solo MongoDB y el backend corre en la máquina.
- Las tareas se organizan en Jira, en el proyecto "Project Tracker" (clave `KAN`), con una épica por área de trabajo.
- Los indicadores EVM se calculan en un único lugar: el backend. El frontend no implementa ninguna fórmula EVM: muestra lo que devuelve el API. Por eso los formularios no muestran indicadores antes de guardar: al crear una actividad no aparece el avance planificado, y al actualizar o corregir el avance no aparece cómo quedarán los indicadores.
- Proyecto y actividades forman un solo agregado: el proyecto es la raíz y las actividades son entidades dentro de él. Viven en el mismo microservicio y en el mismo contexto. No existe una actividad sin proyecto; sí puede existir un proyecto sin actividades.
- El backend es un único servicio: contiene proyectos, actividades y el cálculo EVM. No se divide en un servicio de lectura y otro de escritura, ni se separa el cálculo en un servicio propio. El frontend es una aplicación aparte que lo consume por REST. El enfoque de microservicios se cumple construyendo ese servicio alrededor de una sola capacidad de negocio, con su propia base de datos y su contrato REST.
- El acceso a MongoDB usa `mongoose` y `@nestjs/mongoose`. Son las únicas librerías de acceso a datos aprobadas.
- El backend falla rápido si no hay base de datos: intenta conectarse a MongoDB una sola vez y espera como máximo 5 segundos. Si no lo logra, registra el error y termina con código 1. No se queda vivo reintentando sin abrir su puerto.
- La entrada de los endpoints se valida con `zod`: cada cuerpo de petición tiene su esquema y el tipo sale del esquema. Las variables de entorno se cargan con `@nestjs/config` y se validan al arrancar con un esquema de `zod`. Las respuestas no se validan con `zod`: cada presentador declara su forma con una interfaz de TypeScript, que se revisa al compilar, y las pruebas de integración verifican el contrato.
- MongoDB local corre con el `docker-compose.yml` de la raíz. Las pruebas de integración usan ese mismo servidor con la base de datos `evm_project_tracker_test`.
- Cada proyecto es un solo documento de MongoDB, en la colección `projects`: las actividades van dentro como subdocumentos y cada actividad lleva dentro su lista de registros de avance. Solo se guardan los datos ingresados (nivel 0 de la jerarquía de métricas).
- Las fechas de inicio y fin, de proyecto y de actividad, se guardan como `Date` a medianoche UTC. El API las recibe y las devuelve como texto `AAAA-MM-DD`.
- El esquema de Mongoose solo define la forma: tipos, campos obligatorios e inmutables. Las reglas de negocio no se repiten ahí. La validación de forma (obligatorios, tipos y rangos de un campo) vive en los esquemas de `zod` de la entrada. Las reglas que necesitan el estado del proyecto viven en el agregado.
- El cálculo EVM se escribe como funciones puras, una por nivel de la jerarquía, que reciben datos planos y la fecha de corte. No conocen Mongoose ni NestJS. El consolidado del proyecto suma y vuelve a usar la misma función que deriva los indicadores de una actividad. Hay un solo punto de entrada: `project.evaluate(cutoff)`. Todo indicador que devuelve el API sale de ahí.
- El backend sigue DDD y arquitectura hexagonal, con un caso de uso por endpoint. El detalle está en `.claude/rules/backend-architecture.md`.
- El contrato del API se escribe primero, en `docs/openapi.yaml` (OpenAPI 3.0). Es la fuente de verdad entre backend y frontend: los dos se construyen contra ese archivo y pueden avanzar en paralelo. Si un endpoint cambia, el archivo cambia en la misma rama `feature/*`.
- El frontend se organiza por features, divididas por vistas. La navegación usa `expo-router`. Los datos del API se leen y escriben con hooks propios, sin librería. Las gráficas usan `react-native-gifted-charts` con `react-native-svg`. El calendario de los campos de fecha usa `react-native-calendars`. Las pruebas usan `jest-expo`, `jest` y `@testing-library/react-native`. Mientras el backend no exista, el cliente del API puede devolver los ejemplos del contrato, activado por configuración. El detalle está en `.claude/rules/frontend-architecture.md`.
- Cuando dos escrituras chocan sobre el mismo proyecto, queda la que se guardó primero. La otra no se reintenta en el servidor: el API responde 409 y el cliente vuelve a leer el proyecto y reenvía el cambio. Se prefiere la consistencia sobre la disponibilidad.
- No se marca ninguna actividad como desactualizada: esa función no entra en esta entrega. El API devuelve los días desde el último avance solo como dato informativo, sin umbral ni marca.
- La fecha de corte es el día actual en UTC, igual que las fechas guardadas. No se ajusta a la hora local: en Colombia, después de las 7 p. m., el API ya calcula con la fecha del día siguiente. Se deja así por sencillez. El frontend muestra en UTC toda fecha que sale de una hora del sistema (el día del último avance y el "hoy" del calendario), para que toda la app hable del mismo día que el API.
- La documentación del API usa `@nestjs/swagger` y sirve el contrato tal como está escrito en `docs/openapi.yaml`, sin generarlo desde decoradores: Swagger UI en `/api-docs` y el documento en `/api-docs-json` y `/api-docs-yaml`. El YAML se lee con `js-yaml`. La imagen de Docker del backend lleva una copia de ese archivo.
- Backend y frontend usan las mismas herramientas de calidad: oxlint con análisis de tipos (`oxlint-tsgolint`) como linter, y prettier como formateador (`npm run lint` y `npm run format`). El frontend añade el plugin `react` de oxlint y `oxlint-plugin-react-native` (estilos sin usar, colores literales, estilos en línea y texto fuera de `<Text>`). Prettier usa comillas simples y coma final en los dos; el frontend formatea a 100 columnas y el backend a 80.
- `jscpd` detecta código repetido en los dos proyectos. `npm run lint` corre oxlint con `--deny-warnings`, para que una advertencia también lo haga fallar, y después jscpd, que falla con cualquier bloque de 50 tokens o más que se repita fuera de las pruebas y de los `import`.
- La moneda es el dólar estadounidense (USD). El API guarda y devuelve los montos como números, sin campo de moneda. Los campos de dinero de los formularios (presupuesto y costo real) muestran `USD` a la izquierda; el resto de la app escribe los montos con `$` y los separadores de Colombia (`$24.000`).
- Los campos de número solo aceptan dígitos y un punto decimal (`1250.5`); cualquier otra tecla se ignora. La coma que escriben algunos teclados como tecla decimal se convierte en ese punto. Al salir del campo, el número se muestra con los separadores de Colombia (`1.250,5`), como en el resto de la app.
- La lista de proyectos no se pagina en esta entrega. La paginación se plantea después, si queda tiempo.

### Decisiones pendientes

Estas decisiones aún no están tomadas. No las asumas ni las resuelvas por tu cuenta; pregunta al usuario.

- Cuáles de los puntos valorados se implementan.

No agregues ninguna dependencia que no esté aprobada por el usuario. Cuando una decisión se tome, se registra en este archivo.

## Arquitectura del backend

DDD y arquitectura hexagonal, con un caso de uso por endpoint y un solo punto de cálculo. Las reglas completas están en `.claude/rules/backend-architecture.md` y se aplican a toda tarea que toque `backend/`.

## Arquitectura del frontend

Por features, divididas por vistas. Las reglas completas están en `.claude/rules/frontend-architecture.md` y se aplican a toda tarea que toque `frontend/`. Incluyen verificar cada vista contra el artifact de diseño.

## Reglas de dominio

Lee la sección "Modelo de métricas EVM" de `README.md` antes de tocar cualquier cálculo. Resumen de lo que no se negocia:

- Los datos ingresados por actividad son: nombre, BAC, fecha de inicio, fecha de fin, % completado y AC. El proyecto guarda nombre, fecha de inicio y fecha de fin.
- La fecha de corte no se ingresa ni se guarda: es la fecha actual en el momento de la consulta. La función de cálculo la recibe como parámetro, para que las pruebas usen una fecha fija.
- El BAC y las fechas de una actividad son su línea base: se ingresan al crearla y no se pueden cambiar después. Si cambian, es otra actividad: se elimina y se crea de nuevo. El nombre sí se puede cambiar.
- Cada actualización de % completado y AC se guarda como un registro nuevo con su fecha. No se sobrescribe el anterior. El valor vigente de la actividad es el del último registro. Crear una actividad genera su primer registro.
- Solo se puede corregir el último registro de avance, cuando se digitó mal. Corregir reemplaza sus valores y conserva su fecha.
- La fecha de última actualización de una actividad es la fecha de su último registro. La pone el sistema, es informativa y no entra en ninguna fórmula.
- El % planificado se calcula a partir de las fechas y la fecha de corte. No se ingresa a mano. El API lo devuelve como campo calculado.
- Los indicadores se calculan al leer. No se guardan en la base de datos.
- Las divisiones (CPI, SPI, EAC) pasan por una única función de división segura. Cuando el divisor es 0, el resultado es `null`.
- Una métrica no disponible se representa con `null`, nunca con `0`, `Infinity`, `NaN` ni texto. Las métricas que dependen de ella también son `null`.
- Un índice en 0 es un valor válido y se interpreta como mal desempeño.
- La interpretación de CPI y SPI viaja en un campo aparte, con un estado propio para "no disponible".
- El BAC se ingresa por actividad. El proyecto no tiene un presupuesto propio: su BAC es la suma del de sus actividades.
- El consolidado del proyecto suma BAC, PV, EV y AC de las actividades y recalcula los demás indicadores sobre esas sumas. Nunca promedia índices.
- Los datos inválidos se rechazan al validar la entrada, con error 400: BAC menor o igual a 0, % completado fuera de 0 a 100, AC negativo, fecha de fin anterior o igual a la de inicio (en la actividad o en el proyecto), actividad con fechas fuera del rango de su proyecto.

Si una tarea exige cambiar alguna de estas reglas, detente y consúltalo: `README.md` y este archivo deben cambiar en la misma rama `feature/*` que el código.

## Gráficas y visualización de datos

Antes de crear o cambiar cualquier gráfica, medidor, indicador numérico destacado o pantalla de dashboard, carga la skill `dataviz` y sigue su procedimiento. Aplica a prototipos, artifacts y código del frontend por igual. No elijas el tipo de gráfica ni los colores de memoria.

El tipo de gráfica se elige por el propósito de los datos:

| Propósito | Gráfica |
|---|---|
| Comparar categorías | Barras horizontales si hay muchas categorías o nombres largos; columnas verticales si son pocas |
| Evolución o tendencia en el tiempo | Líneas si hay muchos periodos o la serie es continua; columnas si son pocos periodos discretos |
| Distribución y frecuencia | Histograma para agrupar valores continuos en rangos; diagrama de caja para medianas y valores atípicos |
| Composición (partes de un todo) | Barras apiladas; evita gráficos circulares con más de 4 o 5 categorías |
| Relación y correlación | Dispersión para dos variables numéricas; burbujas para añadir una tercera por tamaño |

Gráficas decididas para este proyecto:

- Evolución frente al plan: gráfica de líneas con el PV planificado acumulado a lo largo de todo el proyecto, calculado desde las fechas y el BAC de cada actividad. El eje va de 0% a 100% del BAC del proyecto. El PV, el EV y el AC se marcan como puntos en la fecha de corte, cada uno con su porcentaje sobre el BAC. No se dibujan líneas de EV ni de AC en esta entrega: el historial de avances se guarda, pero esas líneas no están diseñadas.
- Comparación por actividad: tres barras horizontales apiladas (PV, EV y AC), donde cada barra es el total del proyecto y cada tramo es una actividad. Debajo va la lista numerada de actividades, que dice a qué actividad corresponde cada tramo; los valores están en la vista "Tabla". Cumple la comparación de PV, EV y AC por actividad que pide el enunciado y muestra cuánto aporta cada actividad al resultado del proyecto.
- Tabla de actividades: tercera vista del resumen, junto a "En el tiempo" y "Por actividad". Una fila por actividad y una fila final "Proyecto" con el consolidado. Las columnas se reparten en tres grupos de cuatro, sin scroll horizontal: Valores (BAC, PV, EV y AC), Costo (CV, CPI, EAC y VAC) y Cronograma (% planificado, % completado, SV y SPI). CPI y SPI llevan una marca además del número; los valores no disponibles se muestran como N/A. Cumple la tabla de actividades con sus indicadores calculados que pide el enunciado.
- Estado de CPI y SPI: indicador con el umbral 1 marcado, siempre con texto e icono además del color.

El resumen de un proyecto se mide en pantallas: con cualquiera de sus tres vistas ("En el tiempo", "Por actividad" o "Tabla") cabe completo en una sola pantalla de teléfono (390 × 844), sin scroll. El orden es: estado en una línea, gráfica, CPI y SPI, y las cifras (BAC, EAC, VAC, CV y SV) en filas de números. No se usan tarjetas ni frases explicativas para estos datos.

## Pantalla de actividades

- La pestaña "Actividades" de un proyecto muestra un selector de actividades y, debajo, el detalle de la actividad elegida en la misma pantalla. No hay una pantalla de detalle aparte ni una lista de tarjetas.
- El selector ordena primero las actividades con problemas y, entre ellas, la que lleva más tiempo sin actualizarse.
- Un botón fijo "Todas" abre la lista completa, con el estado y la antigüedad de cada actividad. Esa lista solo sirve para elegir: no crea actividades.
- Las actividades se crean con el botón negro "+ Actividad", a la derecha de las pestañas "Resumen" y "Actividades" y visible en las dos. Así se ve siempre cómo crear una actividad.
- El detalle muestra presupuesto, gastado, completado, la fecha de la última actualización y cuánto avanzó el plan desde entonces, además de los indicadores. Ese avance del plan se calcula con la fecha del último registro de avance.
- La pestaña es una sola pantalla de teléfono (390 × 844), sin scroll. Los botones "Actualizar avance" y "Editar" van fijos en la parte inferior: no se mueven según el contenido de la actividad.
- La comparación entre actividades vive en el resumen del proyecto ("Por actividad"), no en esta pestaña.
- Actualizar no es editar. "Actualizar avance" registra un nuevo avance real y costo real, y es la única acción que cambia la fecha de última actualización. "Editar" corrige: permite cambiar el nombre y corregir el último avance y costo registrados sin cambiar su fecha. Muestra el presupuesto y las fechas solo de lectura, y contiene "Eliminar actividad".

## Calidad de código

El enunciado exige cero code smells.

- Sin bloques de código comentados.
- Sin variables, imports ni parámetros sin usar.
- Sin números ni strings mágicos: van en constantes con nombre.
- Nombres descriptivos para variables, métodos y clases.
- La lógica de negocio no vive en los controladores. Los controladores reciben, delegan y responden.
- Una función hace una sola cosa. Si hace más, se divide.
- Si un bloque de lógica aparece más de dos veces, se abstrae.
- El código, los identificadores y los mensajes de commit van en inglés. La documentación del repositorio va en español.
- Si el proyecto tiene linter configurado, el código pasa el linter sin advertencias antes de darse por terminado. También pasa la revisión de tipos (`npm run typecheck`), que en los dos proyectos incluye las pruebas.
- Las reglas que vigilan estos puntos están en `.oxlintrc.json` y `.jscpd.json` de cada proyecto: `no-unused-vars`, `no-magic-numbers` (se permiten -1, 0, 1 y 2), `complexity` (máximo 10), `max-depth` (3), `max-lines-per-function` (50), `id-length` (mínimo 2 letras, salvo `x` e `y`), `no-warning-comments`, `no-commented-out-tests` y jscpd para el código repetido. En el backend, `no-restricted-imports` impide que un controlador importe del dominio. En las pruebas no aplican los números mágicos ni el largo de funciones: los valores esperados calculados a mano se leen mejor como números. Ningún linter detecta bloques de código comentados ni juzga si un nombre es descriptivo: eso se revisa a mano.

## Pruebas

- Toda la lógica de cálculo EVM tiene pruebas unitarias.
- Los casos borde de `README.md` se prueban uno por uno, como mínimo: AC en 0, proyecto sin actividades y avance real en 0. Cada fila de la tabla "Situaciones borde" tiene una prueba con su mismo nombre, en el bloque `README edge cases ("Situaciones borde")`.
- Cobertura mínima del 80% sobre la capa de negocio, que es `src/projects/domain`. `npm run test:cov` la mide y falla si baja del 80%.
- En el backend, las pruebas viven fuera de `src`, en dos carpetas que repiten su estructura: `test/unit` (`*.spec.ts`) y `test/e2e` (`*.e2e-spec.ts`). Una prueba unitaria lleva el nombre del archivo que prueba: `test/unit/<ruta>.spec.ts` prueba `src/<ruta>.ts`. La prueba e2e de un endpoint va en la carpeta de su controlador y lleva el nombre de su operationId. Los dobles y los datos de prueba van en `support/`, nunca en `src`. El frontend mantiene sus pruebas junto al archivo.
- Cada endpoint tiene al menos un test de integración que valida el contrato de respuesta: código de estado, forma del cuerpo y tipos.
- Las pruebas verifican valores concretos calculados a mano. Una prueba que solo comprueba que la función devuelve algo no cuenta.
- No des una tarea por terminada sin haber ejecutado las pruebas y haber visto que pasan.

## API

- REST. Operaciones para crear, editar y eliminar proyectos y actividades.
- Crear un proyecto no recibe actividades: devuelve el `id` del proyecto y las actividades se crean después, una por petición, con ese `id`. Hay una sola forma de crear una actividad, exista o no el proyecto desde antes.
- Las actividades se exponen anidadas bajo su proyecto (`/projects/:id/activities`).
- Actualizar el avance, corregir el último avance y cambiar el nombre de una actividad son operaciones distintas del API: `POST /projects/:id/activities/:activityId/progress-updates` agrega un registro, `PUT /projects/:id/activities/:activityId/progress-updates/:updateId` corrige el último (409 si no es el último) y `PATCH /projects/:id/activities/:activityId` solo acepta el nombre. Solo la primera cambia la fecha de última actualización.
- Los indicadores se devuelven por actividad y consolidados por proyecto, junto con la interpretación de CPI y SPI.
- Las escrituras no devuelven indicadores: responden 201 con el `id` o 204 sin cuerpo. Los indicadores se leen con `GET /projects` y `GET /projects/:id`.
- `GET /projects` devuelve un resumen por proyecto, solo con lo que usan la tarjeta de la lista y los filtros: `id`, nombre, número de actividades, CPI, SPI, EAC y la interpretación. Las demás métricas solo vienen en el detalle.
- La curva de PV planificado tiene su propio endpoint, `GET /projects/:id/planned-value-curve`: un punto por día, del inicio al fin del proyecto. Depende solo del BAC y de las fechas, no del avance ni de la fecha de hoy. Los valores de hoy vienen en `GET /projects/:id`.
- `GET /projects/:id` devuelve también lo que las vistas muestran y el frontend no calcula: PV, EV y AC como porcentaje del BAC (del proyecto y de cada actividad), el % planificado en la fecha de la última actualización de cada actividad y los días sin actualizar.
- Los errores tienen un cuerpo único: `statusCode` y `message`. Los 400 añaden `errors`, una lista con `field` y `message` por cada campo inválido. Un identificador que no existe o con formato inválido responde 404.
- El API no redondea para mostrar: el formato de los números lo da el frontend.
- La documentación OpenAPI queda accesible localmente en `/api-docs`, y cada endpoint documenta descripción, esquemas de request y response, y códigos de error. Se escribe en `docs/openapi.yaml`, no en decoradores del código.

## Git

El historial del repositorio es parte de la entrega. Se sigue Gitflow estricto.

- `main` es producción. `develop` es la rama de integración.
- Cada funcionalidad va en su propia rama `feature/*`, creada desde `develop`.
- Cada feature entra a `develop` con un merge sin fast-forward (`git merge --no-ff`), para que la rama quede visible en el historial. No se abren Pull Requests: en el proyecto trabaja una sola persona. Nunca se hace commit directo en `develop` ni en `main`.
- Antes del merge final a `main` existe al menos una rama `release/*`.
- Los mensajes de commit son descriptivos, en inglés y en imperativo: `Add EVM calculation service`, `Fix CPI edge case when AC is zero`. Mensajes como `fix`, `cambios` o `wip` no son aceptables.
- Al terminar y verificar una tarea, haz commit en su rama `feature/*`, fusiónala a `develop` y sube ambas. No abras Pull Requests. Las ramas `release/*` y el merge a `main` solo se hacen cuando el usuario lo pide.

## Registro del proceso con IA

- `docs/PROMPTS_LOG.md` lo genera el hook `.claude/hooks/save-prompt.sh` con cada prompt del usuario. Nunca lo edites, reordenes ni resumas a mano.
- `AI_PROCESS.md` debe ser honesto y escrito a partir de lo que realmente pasó. No inventes prompts, decisiones ni verificaciones.
- Cuando el usuario rechace o cambie una sugerencia tuya, o cuando verifiques un cálculo a mano, dilo de forma explícita en tu respuesta: es material para `AI_PROCESS.md`.

## Trabajo con varios agentes

- Cada agente trabaja en una sola rama `feature/*` y no toca archivos fuera del alcance de su tarea.
- Dos agentes no editan el mismo archivo a la vez. Si tu tarea necesita un archivo de otra tarea, detente y repórtalo.
- Los archivos compartidos (`README.md`, `AGENTS.md`, configuración del linter, configuración de Docker y de CI) solo los cambia el agente al que se le asignó ese cambio.
- Al terminar, reporta: qué cambiaste, qué pruebas ejecutaste y su resultado, y cualquier decisión que tomaste que no estuviera en la tarea.
- Si algo falla o queda sin hacer, repórtalo tal cual. No lo ocultes ni lo des por hecho.
