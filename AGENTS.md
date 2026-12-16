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

Valorado por el enunciado, pendiente de decidir si se incluye: OpenAPI/Swagger, Docker, pipeline CI/CD en Azure DevOps o Jenkins con secretos en Vault, y Jira.

### Decisiones tomadas

- El frontend es una app móvil y se diseña mobile first: las pantallas se piensan para teléfono. El soporte de otros dispositivos se revisa después y no condiciona el diseño.
- El repositorio se separa en dos carpetas: `frontend` y `backend`. La infraestructura local usa un archivo de Docker Compose que levanta MongoDB.
- Las tareas se organizan en Jira, en el proyecto "Project Tracker" (clave `KAN`), con una épica por área de trabajo.

### Decisiones pendientes

Estas decisiones aún no están tomadas. No las asumas ni las resuelvas por tu cuenta; pregunta al usuario.

- Cuántos microservicios hay y qué responsabilidad tiene cada uno.
- Qué librerías se usan en cada capa: acceso a MongoDB, validación, pruebas, gráficas, navegación y estado.
- Cuáles de los puntos valorados se implementan.

No agregues ninguna dependencia que no esté aprobada por el usuario. Cuando una decisión se tome, se registra en este archivo.

## Reglas de dominio

Lee la sección "Modelo de métricas EVM" de `README.md` antes de tocar cualquier cálculo. Resumen de lo que no se negocia:

- Los datos ingresados por actividad son: nombre, BAC, fecha de inicio, fecha de fin, % completado y AC. El proyecto guarda la fecha de corte.
- El % planificado se calcula a partir de las fechas y la fecha de corte. No se ingresa a mano. El API lo devuelve como campo calculado.
- Los indicadores se calculan al leer. No se guardan en la base de datos.
- Las divisiones (CPI, SPI, EAC) pasan por una única función de división segura. Cuando el divisor es 0, el resultado es `null`.
- Una métrica no disponible se representa con `null`, nunca con `0`, `Infinity`, `NaN` ni texto. Las métricas que dependen de ella también son `null`.
- Un índice en 0 es un valor válido y se interpreta como mal desempeño.
- La interpretación de CPI y SPI viaja en un campo aparte, con un estado propio para "no disponible".
- El consolidado del proyecto suma BAC, PV, EV y AC de las actividades y recalcula los demás indicadores sobre esas sumas. Nunca promedia índices.
- Los datos inválidos se rechazan al validar la entrada, con error 400: BAC menor o igual a 0, % completado fuera de 0 a 100, AC negativo, fecha de fin anterior o igual a la de inicio.

Si una tarea exige cambiar alguna de estas reglas, detente y consúltalo: `README.md` y este archivo deben cambiar en el mismo Pull Request que el código.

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
- Si el proyecto tiene linter configurado, el código pasa el linter sin advertencias antes de darse por terminado.

## Pruebas

- Toda la lógica de cálculo EVM tiene pruebas unitarias.
- Los casos borde de `README.md` se prueban uno por uno, como mínimo: AC en 0, proyecto sin actividades y avance real en 0.
- Cobertura mínima del 80% sobre la capa de negocio.
- Cada endpoint tiene al menos un test de integración que valida el contrato de respuesta: código de estado, forma del cuerpo y tipos.
- Las pruebas verifican valores concretos calculados a mano. Una prueba que solo comprueba que la función devuelve algo no cuenta.
- No des una tarea por terminada sin haber ejecutado las pruebas y haber visto que pasan.

## API

- REST. Operaciones para crear, editar y eliminar proyectos y actividades.
- Los indicadores se devuelven por actividad y consolidados por proyecto, junto con la interpretación de CPI y SPI.
- Si se implementa OpenAPI, queda accesible localmente en `/api-docs` o `/swagger-ui`, y cada endpoint documenta descripción, esquemas de request y response, y códigos de error.

## Git

El historial del repositorio es parte de la entrega. Se sigue Gitflow estricto.

- `main` es producción. `develop` es la rama de integración.
- Cada funcionalidad va en su propia rama `feature/*`, creada desde `develop`.
- Cada feature entra a `develop` mediante un Pull Request. Nunca se hace commit directo en `develop` ni en `main`.
- Antes del merge final a `main` existe al menos una rama `release/*`.
- Los mensajes de commit son descriptivos, en inglés y en imperativo: `Add EVM calculation service`, `Fix CPI edge case when AC is zero`. Mensajes como `fix`, `cambios` o `wip` no son aceptables.
- No hagas commit, push, merge ni abras Pull Requests sin que el usuario lo pida.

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
