# AI_PROCESS.md

Registro de cómo usé la IA en esta prueba. Sigue el orden que pide el enunciado. Los prompts citados están copiados tal cual, con sus errores de tipeo. El número de cada uno es el de `docs/PROMPTS_LOG.md`.

## 1. Herramientas de IA y por qué las elegí

Trabajo en el editor de agentes Orca y uso principalmente Claude Code, porque es la herramienta que considero que me da mejores resultados en código. Sin embargo, he usado otras herramientas, como Codex, para complementar las falencias de Claude Code y para hacer pruebas adversariales: dos modelos de familias distintas comparan resultados y aportan perspectivas diferentes del código.

En este ejercicio pesaron además tres cosas de Claude Code:

- **Una conversación que planifica y subagentes que ejecutan.** Trabajé siempre en una sola conversación, donde investigaba, diseñaba, decidía y revisaba. La ejecución la delegué en subagentes. Cada uno trabajaba en su propia rama `feature/*` y en una copia aislada del repositorio (un worktree), así que varias tareas avanzaban en paralelo sin pisarse. La conversación principal revisaba cada entrega, la fusionaba en `develop` y me reportaba.
- **Hooks.** Lo primero que construí fue el hook que guarda cada prompt (prompt 1), para no depender de copiarlos a mano.
- **Reglas que el agente lee solo.** Antes de programar escribí las reglas del proyecto en `AGENTS.md` y en `.claude/rules/` (prompt 8), para que todos los agentes siguieran las mismas.

Usé dos modelos:

- **Claude Fable 5.2** en la conversación principal, del 16 de diciembre al 17 en la madrugada: investigación de EVM, diseño de pantallas, contratos del API y plan de tareas.
- **Claude Opus 5.5** para ejecutar. Lo pedí cuando el plan estuvo listo:
  > los proximos agentes mandalos con opus porque fable, ya planifico todo y deberia solo ser ejecutar

  (prompt 111). Desde la mañana del 17 la conversación principal también usó Opus 5.5.

Dentro de Claude Code usé estas piezas:


| Pieza                                | Para qué                                                                                  |
| ------------------------------------ | ----------------------------------------------------------------------------------------- |
| Subagentes                           | Ejecutar las tareas en paralelo, cada una en su rama y su worktree.                       |
| Context7 (MCP)                       | Consultar la documentación vigente de cada librería antes de usarla.                      |
| Claude in Chrome                     | Crear y mover las tareas de Jira, y revisar ejemplos de otras apps en la web.             |
| Artifact                             | Diseñar las pantallas en un lienzo antes de programar.                                    |
| Skills `dataviz` y `frontend-design` | Elegir las gráficas y sus colores, y diseñar las pantallas.                               |
| Engram                               | Memoria entre sesiones, para no perder las decisiones cuando la conversación se compacta. |
| Emulador de Android                  | Recorrer la app real, con el backend real, y tomar capturas.                              |


## 2. Prompts enviados

Todos están en `docs/PROMPTS_LOG.md`, textuales y en orden cronológico, con su fecha y hora. Los guarda el hook `.claude/hooks/save-prompt.sh` cada vez que envío uno. El archivo no se edita a mano.

Tres cosas para leerlo:

- Las entradas que empiezan con `<agent-message` o `<task-notification>` no las escribí yo. Son el reporte final de un subagente y el aviso de que terminó. El hook las guarda porque llegan a la conversación igual que un prompt.
- El prompt 1 lo agregué a mano (sesión `backfill-manual`). Es el que pidió crear el hook, así que el hook todavía no existía.
- El caso con el que verifiqué los cálculos (sección 5) lo generé en otra sesión de Claude Code, sin el contexto del proyecto. El hook solo registra las sesiones abiertas en este repositorio, así que ese prompt no está en el archivo: está copiado en la sección 5.

## 3. Cómo aprendí EVM

Empecé preguntándole a la IA qué era EVM y cómo se relacionaban las métricas, y después pasé a pequeños ejercicios de cálculo. Ya avanzado el proyecto, fui corrigiendo mis ideas al implementar las actividades y su dependencia con los proyectos. Saber que el proyecto depende de la suma de los valores de sus actividades me ayudó a comprender mejor qué era realmente el EV y cómo se calculaba, más allá de las fórmulas planteadas en el enunciado.

En el registro de prompts se ve ese recorrido. La primera petición fue investigar antes de pensar en código:

> Vamos primero a investigar los conceptos explicados dentro del documento, de esa forma comprendemos que es lo que queremos mostrar.

(prompt 2). Después:

- **Prompt 3.** Pensé el problema como desarrollador: qué variables hay que pedir en cada etapa del negocio. Vi que la explicación daba el tiempo por supuesto: "aqui veo que la variable del tiempo es supuesta. Debemos incluirla". De ahí salieron las fechas de inicio y fin, que son las que permiten calcular el avance planificado.
- **Prompt 4.** No entendía por qué el presupuesto (BAC) es por actividad y no por proyecto. Le pedí que me explicara ese matiz contra lo que yo entendía.
- **Prompts 5 y 6.** Los casos borde. Mi primera idea era que casi todos eran divisiones entre cero que se resolvían con un condicional. Al desarrollarlos vi que eran otra cosa: "Las diferentes situaciones que propones realmente son dependencias cruzadas de las metricas cuando dependen de otras". Pedí dejar escrita en el README la jerarquía de cada métrica y de qué depende.
- **Prompt 57.** Para decidir dónde se calculan las métricas pedí usar el método socrático: primero preguntas sobre qué estamos resolviendo, después argumentos a favor y en contra.

**Cómo validé antes de implementar.** Ese ida y vuelta fue la validación: cada duda cambió el modelo antes de escribirlo. El modelo quedó en `README.md`, sección "Modelo de métricas EVM" (jerarquía, dependencias, casos borde y consolidado), el 16 de diciembre a las 13:59 (commit `9fbd645`). La primera línea del cálculo se escribió a las 20:27 del mismo día (commit `b9bfc32`), contra ese modelo.

## 4. Dos decisiones donde no seguí lo que la IA sugirió

Las fui documentando a medida que trabajaba con la IA.

### 4.1 Cómo mostrar la información: compacta, en una pantalla y con patrones conocidos

En el diseño de las pantallas corregí varias veces a la IA en la misma dirección: menos pantallas, la información junta y formas que el usuario ya conoce.

**La gráfica.** La IA propuso gráficas de barras para el resumen. Las cambié por una de líneas:

> No creo que la eleccion de graficas sea la mejor, una diagrama de lienas da mejor informacion, da el valor actual, como hemos avanzado y como se diferencia del esperado.

(prompt 22). En el mismo prompt le pasé una guía para elegir el tipo de gráfica según el propósito de los datos. Quedó como regla en `AGENTS.md`, sección "Gráficas y visualización de datos". Después pedí juntar dos gráficas en una:

> yo creo que podemos compactar la informacion en una misma grafica en el caso de estas 2 graficas.

(prompt 33).

**Todo en una pantalla.** De las propuestas de diseño de una pantalla, la IA consideraba mejor la D. Rechacé la D y la C:

> aunque sea mejor la D, siento que es molesta y compacta mucho la vision al tener que dejar tanto margen en gris en la parte superior y la C, considero que genera un probelma de scroll y de vision al poder desplegar toda la data en una sola pantalla. Dame mas propuestas teniendo estos problemas que observas en cuenta y mi feedback

(prompt 50). Esa idea quedó como regla en `AGENTS.md`: el resumen del proyecto y la pestaña de actividades caben cada uno en una pantalla de teléfono (390 × 844), sin scroll.

**Patrones conocidos.** Pedí revisar el diseño contra reglas de UI/UX ("Las pantallas plateadas no cumplen con reglas UI/UX", prompt 25) y tomar como referencia una app de métricas conocida ("Vamos a inspirarnos en otra plataforma que muestra metricas, youtube studio", prompt 30). Acepté el calendario propuesto justamente porque seguía la forma común ("El patron de fechas me parece correcto porque es la forma comun de tratar calendarios", prompt 46).

**Por qué.** El estado de un proyecto se revisa de un vistazo: si hay que hacer scroll o cambiar de pantalla para verlo, se pierde. Y una interfaz parecida a las que el usuario ya usa baja la curva de aprendizaje. Las medidas de accesibilidad, como que cada estado lleve texto e icono además del color, no salieron de mí: vienen de la skill `dataviz`.

### 4.2 Escrituras concurrentes: control de versión y sin reintentos en el servidor

**Qué propuso la IA.** Que cada caso de uso de escritura cargara el proyecto, lo cambiara en memoria y lo guardara entero.

**Qué le señalé.**

> ahi el caso de uso esta mal planteado porque solicitudes diferentes pueden generar problemas de carrera, las transacciones deben ser atomicas, es aislamiento por el momento no nos debe preocupar

(prompt 92). La IA reconoció el fallo: si dos peticiones cambian el mismo proyecto a la vez, la segunda pisa a la primera. Planteó dos salidas: hacer de cada escritura una sola operación de MongoDB, o mantener cargar, cambiar y guardar con control de versión. Elegí la segunda porque conserva las reglas en el agregado.

**El reintento.** La IA implementó entonces un reintento automático en el servidor cuando hay conflicto de versión (commit `8b41e83`) y me preguntó cuántas veces reintentar. Lo rechacé:

> para mongo, solo debe quedarse la que se ejecuto, el usuario es el que debe mandar el reintento despues de que actualice su data al recibir el mensaje de error. Por el momento no necesitamos retirar consistencia en por de la diponibilidad de la data, ya que no hay multiple usuarios, mantengamos son buenas practicas

(prompt 120). Quedó en el commit `3c61e17`: ante un conflicto el API responde 409 y no reintenta.

**Por qué.** Un reintento en el servidor vuelve a aplicar un cambio que el usuario hizo mirando datos viejos. Prefiero que el usuario vea los datos nuevos y decida. Es preferir la consistencia sobre la disponibilidad, y con un solo usuario ese costo casi no se nota.

### 4.3 Otras veces que cambié la propuesta de la IA

#### Crear un proyecto y su primera actividad: dos peticiones, no una

**Qué propuso la IA.** Que `POST /projects` aceptara una lista opcional de actividades y guardara todo o nada. Su argumento: el proyecto es la raíz del agregado y debería nacer completo; con dos peticiones, si falla la segunda queda un proyecto a medias.

**Qué decidí.** Dos peticiones. Crear el proyecto devuelve su `id` y las actividades se crean después, una por petición, con ese `id`.

Mi prompt:

> prefiero que sean 2 peticiones y que retorne el ID del proyecto y con ese ID el frontend sea capaz de crear la actividad, porque al final ese sera el mismo proceso que se hara cuando ya exista el proyecto creado, asi reducimos complejidades innecesarias

**Por qué.** Ya había notado el problema antes de decidir: si el endpoint de crear proyecto también crea actividades, y aparte existe el botón para crear actividades una por una, hay dos caminos para lo mismo. Con dos peticiones hay una sola forma de crear una actividad, exista o no el proyecto desde antes.

**Qué pasó después.** La IA reconoció que mi argumento eliminaba dos cosas que su propuesta traía: los errores anidados (decir cuál actividad de la lista falló) y el caso "lista inválida, no se guarda nada". También señaló una consecuencia que yo no había visto: si el botón final del asistente dispara las dos peticiones y falla la segunda, al reintentar se duplicaría el proyecto. La solución fue cambiar el diseño: el paso 1 del asistente crea el proyecto y el paso 2 es el formulario normal de "Nueva actividad", con la opción de omitirlo. Un proyecto sin actividades es un estado válido del modelo.

#### Sin vista previa de indicadores en los formularios

**Qué propuso la IA.** En el diseño, el formulario de "Actualizar avance" mostraba un bloque "Así quedan los indicadores al guardar", con el CPI y el SPI recalculados mientras el usuario escribía. Los formularios de crear y editar actividad mostraban el "Avance planificado a hoy" calculado al elegir las fechas.

**Qué decidí.** Quitarlos. Mi prompt, al ver la vista previa:

> claro, garcias por ponerlo, este que esta en la foto que es primer constraint no seria posible, retiralo

Y sobre dónde vive la fórmula:

> Es valida, pero eso lo resolvemos justamente obligando a que exista en un unico lugar y seria el backend

**Por qué.** Para recalcular mientras se escribe, el frontend tendría que implementar las fórmulas EVM. Eso deja la misma regla en dos lugares, y el día que cambie una se desincronizan. Decidí que los indicadores se calculan solo en el backend y que el frontend no implementa ninguna fórmula: muestra lo que devuelve el API.

**Consecuencias en el diseño.** Al crear una actividad no aparece el avance planificado. Al editarla aparece el valor guardado que devuelve el API y, si cambio las fechas, el aviso "Se recalcula al guardar".

#### Durante la implementación

La implementación la hicieron los subagentes. Estas son las decisiones de esa etapa en las que intervine:

- **Porcentajes sobre el presupuesto.** Propuse calcular en el frontend el PV, el EV y el AC como porcentaje del BAC, porque solo sirven para dibujar. La IA recomendó el backend, para que el frontend no haga ninguna cuenta y todo número que se muestra salga del API. Acepté, dejando abierta la revisión de la complejidad del contrato.
- **Color de la vista "Por actividad".** Pedí ver las opciones en el artifact antes de decidir. La IA recomendó la opción A; elegí la B, un color por actividad.
- **Fecha de corte en UTC.** La dejé en UTC por sencillez. Al probar la app en el emulador apareció una inconsistencia: el resumen decía "Hoy, 17 dic" y la fecha del último avance decía 16 dic, porque se mostraba con la hora del teléfono. Decidí mostrar también en UTC toda fecha que sale de una hora del sistema.
- **Barra "Listo" y separador decimal.** Un subagente reportó que no podía construir la barra "Listo" sobre el teclado numérico porque la API de React Native está deprecada. Le dije a la IA principal que eso me preocupaba; la IA buscó en el código fuente de React Native 0.88 una propiedad que sí la construye (`inputAccessoryViewButtonLabel`) y la implementó.
- **Mensajes de error en inglés.** Los 400 del API llegan en inglés. Decidí dejarlos así.
- **Avisos de éxito y "Guardar y agregar otra actividad".** La primera entrega de los formularios no los traía. Pedí construir los dos; los avisos los marqué como muy importantes.
- **El backend no se queda vivo sin base de datos.** Al levantar el proyecto vi que el backend seguía corriendo sin MongoDB y sin abrir su puerto. Pedí que fallara rápido: "Pero entonces el backend deberia mandar un graceful shutdown si no sepuede conectar a el mongo, no quedarse vivo" (prompt 193). Ahora intenta conectarse una vez, espera 5 segundos y termina con código 1.

### 4.4 Donde la IA me corrigió a mí

- **Orden de construcción del backend.** Propuse construir los endpoints antes que los casos de uso. La IA me corrigió: el endpoint depende del caso de uso, y el caso de uso depende del puerto del repositorio, no de Mongoose. Acepté el orden: carpetas, entidades, puertos, casos de uso y, en paralelo, Mongoose y endpoints.
- **Entidades, no value objects.** En el prompt 57 llamé "value objects" a las actividades. Son entidades dentro del agregado, porque tienen identidad propia.

### 4.5 Errores de la IA

- **El separador decimal.** La IA cambiaba el punto por coma mientras se escribía, y eso convertía "7.000" (siete mil) en 7. Lo detectaron las pruebas de los formularios al fusionarlos. La IA lo corrigió para que el punto se interprete al leer el número.
- **"El linter pasa".** La IA me reportó que el linter pasaba cuando solo había terminado con código 0. oxlint trata las variables e imports sin usar como advertencias, y por defecto las advertencias no lo hacen fallar. La IA lo notó al revisar la salida, agregó `--deny-warnings` y lo comprobó: con un import sin usar el linter falla, y sin él pasa.

## 5. Cómo verifiqué que los cálculos son correctos

### Un caso independiente

Para no verificar el cálculo con la misma IA que lo escribió, abrí otra sesión de Claude Code sin el contexto del proyecto, solo con el EVM del enunciado. Este fue el prompt:

```
Imagina que tengo un proyecto con un BAC de 100k dolares USD

y tiene 2 actividades que cada una valen 50k cada una.

Necesitamos una API REST que exponga operaciones para crear, editar y eliminar
proyectos y actividades. Cada actividad debe registrar los siguientes datos:
- Nombre
- Presupuesto total planificado (BAC — Budget at Completion)
- Porcentaje de avance planificado a la fecha de corte
- Porcentaje de avance real completado
- Costo real incurrido hasta la fecha (AC — Actual Cost)
Con esos datos, el sistema debe calcular automáticamente los siguientes indicadores por
actividad y de forma consolidada por proyecto:
Indicador Fórmula
PV — Planned Value % planificado × BAC
EV — Earned Value % completado × BAC
CV — Cost Variance EV − AC
SV — Schedule Variance EV − PV
CPI — Cost Performance Index EV / AC
SPI — Schedule Performance Index EV / PV
EAC — Estimate at Completion BAC / CPI
VAC — Variance at Completion BAC − EAC
El API también debe retornar la interpretación de CPI y SPI: si el proyecto está bajo
presupuesto o sobre presupuesto, adelantado o atrasado. Un CPI mayor a 1 indica
2
eficiencia en costos; menor a 1 indica que se está gastando más de lo que se avanza. El
SPI funciona con la misma lógica pero sobre el cronograma.

Supongamos que el proyecto dura todo el mes de enero del 2027, y hoy es 17, que valores tendra cada valor si estuviera en los 2 quartiles medios a dia de hoy
```

La sesión asumió que las dos actividades duran todo enero con avance lineal, y que al 17 de enero el avance planificado es 17/31 = 54,84 %. Interpretó "los 2 cuartiles medios" como el avance real: la Actividad 1 en el punto medio del segundo cuartil (37,5 %) y la Actividad 2 en el del tercero (62,5 %). Como el enunciado no da el costo real, puso $22.000 para la Actividad 1 y$28.000 para la Actividad 2. Su resultado:


| Indicador       | Actividad 1       | Actividad 2      | Proyecto       |
| --------------- | ----------------- | ---------------- | -------------- |
| BAC             | 50.000            | 50.000           | 100.000        |
| % planificado   | 54,84 %           | 54,84 %          | 54,84 %        |
| % real          | 37,5 %            | 62,5 %           | 50 %           |
| AC              | 22.000            | 28.000           | 50.000         |
| PV              | 27.419,35         | 27.419,35        | 54.838,71      |
| EV              | 18.750            | 31.250           | 50.000         |
| CV = EV − AC    | −3.250            | +3.250           | 0              |
| SV = EV − PV    | −8.669,35         | +3.830,65        | −4.838,71      |
| CPI = EV / AC   | 0,852             | 1,116            | 1,000          |
| SPI = EV / PV   | 0,684             | 1,140            | 0,912          |
| EAC = BAC / CPI | 58.666,67         | 44.800           | 100.000        |
| VAC = BAC − EAC | −8.666,67         | +5.200           | 0              |
| Costo           | Sobre presupuesto | Bajo presupuesto | En presupuesto |
| Cronograma      | Atrasado          | Adelantado       | Atrasado       |


### Cómo lo evalué

1. **Revisé las cuentas a mano.** Por ejemplo: EV de la Actividad 1 = 37,5 % × 50.000 = 18.750; CPI = 18.750 / 22.000 = 0,852; EAC = 50.000 / 0,852 = 58.666,67. Todas las cifras de la tabla cuadran con sus fórmulas.
2. **Pasé los mismos datos por el cálculo del backend**, con el 17 de enero de 2027 como fecha de corte. Es la función `evaluateProject`, la misma que usa el API para responder.
3. **Comparé los dos resultados.**

EV, AC, CV, CPI, EAC, VAC y las interpretaciones de costo y cronograma coinciden exactamente, en las dos actividades y en el proyecto. PV, SV y SPI difieren:


| Indicador             | Caso externo    | Backend         |
| --------------------- | --------------- | --------------- |
| % planificado         | 54,84 % (17/31) | 53,33 % (16/30) |
| PV de cada actividad  | 27.419,35       | 26.666,67       |
| SV de la Actividad 1  | −8.669,35       | −7.916,67       |
| SV de la Actividad 2  | +3.830,65       | +4.583,33       |
| SPI de la Actividad 1 | 0,684           | 0,703           |
| SPI de la Actividad 2 | 1,140           | 1,172           |
| PV del proyecto       | 54.838,71       | 53.333,33       |
| SV del proyecto       | −4.838,71       | −3.333,33       |
| SPI del proyecto      | 0,912           | 0,938           |


**Por qué difieren.** No es una fórmula distinta: es cómo se cuentan los días. El caso externo cuenta el 17 como día transcurrido, de 31 días. El modelo del README mide el tiempo entre fechas: (corte − inicio) / (fin − inicio). Del 1 al 17 de enero hay 16 días, y del 1 al 31 hay 30. Con el mismo % planificado los tres indicadores coinciden: por ejemplo, el SPI de la Actividad 1 es 18.750 / 26.666,67 = 0,703. La consecuencia de la regla del README: el plan de una actividad llega al 100 % al empezar su último día, no al terminarlo.

### Por qué los números tienen sentido

- La Actividad 1 gastó 22.000 para ganar 18.750: su CPI es menor que 1 y su EAC (58.666,67) pasa su presupuesto. La Actividad 2 es el caso contrario.
- El proyecto queda con CPI exacto en 1, porque el CV de una actividad (−3.250) compensa el de la otra (+3.250). Si se promediaran los CPI de las actividades daría (0,852 + 1,116) / 2 = 0,984, y el proyecto parecería sobre presupuesto sin estarlo. Por eso el consolidado suma BAC, PV, EV y AC y recalcula los índices, nunca los promedia. Lo cubre la prueba `does not average the indexes of the activities`, en `backend/test/unit/projects/domain/evm/evaluate-project.spec.ts`.
- El proyecto va atrasado aunque la Actividad 2 vaya adelantada: lo que se atrasa la Actividad 1 pesa más que lo que se adelanta la 2.

### Pruebas unitarias

- Las pruebas del cálculo, en `backend/test/unit/projects/domain/evm/`, comparan contra valores calculados a mano. Por ejemplo, en el proyecto de ejemplo: CPI = 6.000 / 8.300 = 0,7229, SPI = 6.000 / 8.600 = 0,6977 y EAC = 24.000 / 0,7229 = 33.200.
- Cada caso borde de la tabla "Situaciones borde" del README tiene una prueba con su mismo nombre, en el bloque `README edge cases ("Situaciones borde")`.
- `make coverage` corre las pruebas unitarias y mide la cobertura de la capa de dominio: 68 pruebas, con 98,6 % de las líneas, 89,2 % de las ramas y el 100 % de las funciones.

### Comprobaciones en la app

La IA también hizo cuentas a mano sobre la app corriendo en el emulador, contra el backend real, con el 17 de diciembre de 2026 como fecha de corte, y me las reportó:


| Dato                                                                                   | Cálculo                          | Resultado en pantalla |
| -------------------------------------------------------------------------------------- | -------------------------------- | --------------------- |
| PV de una actividad de 5.000, del 7 al 28 dic                                          | 5.000 × 10 / 21                  | 2.381 (48%)           |
| CPI de esa actividad con 45% y costo 1.500                                             | 2.250 / 1.500                    | 1,50                  |
| EAC y VAC de esa actividad                                                             | 5.000 / 1,5 y 5.000 − 3.333      | 3.333 y +1.667        |
| SV de esa actividad                                                                    | 2.250 − 2.381                    | −131                  |
| PV de un proyecto con dos actividades (3.000 del 7 al 28 dic y 7.000 del 14 al 31 dic) | 3.000 × 10 / 21 + 7.000 × 3 / 17 | 2.664 (27%)           |
| CPI y SPI de ese proyecto (EV 1.300, AC 1.400)                                         | 1.300 / 1.400 y 1.300 / 2.664    | 0,93 y 0,49           |
| EAC de ese proyecto                                                                    | 10.000 / 0,9286                  | 10.769                |
| % gastado de una actividad con costo 2.300 y presupuesto 2.000                         | 2.300 / 2.000                    | 115%                  |


## 6. Decisión de arquitectura que tomé de forma independiente

### DDD con arquitectura hexagonal

Fue mi punto de partida al pensar la arquitectura del backend:

> Ahora vamos a pensar en la arquitectura del backend, por el momento para mi es DDD y hexagonal, pero tiene mucos flujos de calculos que posiblemente puedan ser use_cases ya que en algunos necesitamos calcular actividades y sus agregados y en otros solo actividades o 1 de ellas

(prompt 87).

**Por qué DDD.** Casi todo lo que hace la aplicación es dominio: calcula y muestra métricas de negocio. Los datos se ingresan por actividad, y el proyecto, que es el agregado, suma los valores base de sus actividades (BAC, PV, EV y AC) y recalcula sus indicadores sobre esas sumas. Esas dependencias entre cálculos son la complejidad real del proyecto, y DDD las pone en un solo lugar:

- `Project` es la raíz del agregado. `Activity` y `ProgressUpdate` son entidades dentro de él, y todo cambio entra por un método de `Project`.
- El cálculo son funciones puras en `domain/evm/`, con un solo punto de entrada: `project.evaluate(cutoff)`.

Si la aplicación fuera un CRUD sencillo, un modelo de dominio así no se justificaría.

**Por qué hexagonal.** Aísla ese dominio de HTTP y de MongoDB con puertos: `ProjectRepository`, `Clock` e `IdGenerator`. Por eso el dominio se prueba sin base de datos y con una fecha de corte fija. Y, como planteé en el prompt, hay un caso de uso por endpoint: unos flujos evalúan el proyecto con todas sus actividades y otros una sola actividad.

### Un solo servicio de backend

El enunciado pide un API REST "con un enfoque de microservicios". La pregunta era cuántos servicios y con qué responsabilidad.

**Mi posición de partida.** Proyectos y actividades no se separan:

> Los proyectos nuncan van a ser microservicios separados de las actividades ya que como tu mismo comentaste los proyectos son agregados de las actividades como esta planeado, asi que deberan vivir en el mismo MS y el mismo BC. Asi que no puede existir una actividad sin proyecto, pero puede exitir un proyecto sin actividades

**Cómo la puse a prueba.** No quería quedarme con mi primera idea sin atacarla:

1. Pedí artículos para verificar la definición de microservicio, porque mi definición era "una única responsabilidad". Las fuentes la matizan: la unidad es la capacidad de negocio o el contexto delimitado, no la entidad ni el verbo. Tomada al pie de la letra, "una responsabilidad" lleva a servicios demasiado pequeños.
2. Le pedí a la IA que argumentara en mi contra, desde la posición de alguien que quiere más de un microservicio. De cinco contraargumentos, los que quedaron en pie fueron el riesgo de que un evaluador vea un solo servicio y lo lea como monolito, y que la tasa de cambio de moneda sí es una capacidad distinta.
3. Propuse yo una alternativa: un servicio de escritura y otro de lectura, con el cálculo en el de lectura. La exploramos en serio: si compartir base de datos es un antipatrón, y cómo compartir el esquema como librería del monorepo de NestJS.

**Qué me hizo descartar la división lectura/escritura.** Escribir los contratos. Al listar los endpoints se vio que todos los GET llevan cálculo, que el servicio de escritura no tendría ningún GET, que los dos servicios expondrían las mismas rutas cambiando solo el verbo, y que hasta el formulario de editar dependería de los dos. Para el frontend sería un solo API partido en dos procesos.

**Decisión.** Un único servicio de backend, separado del frontend:

> ahora viendo estos argumento creo que lo ideal seria un unico repo de backend separado del frontend, cada uno como un servicio separado

El enfoque de microservicios lo cumplo construyendo ese servicio alrededor de una sola capacidad de negocio, con su propia base de datos y su contrato REST. Un segundo servicio solo tendría sentido para una capacidad distinta, como la tasa de cambio, que hoy es un pendiente opcional.

**Fuentes consultadas.** Las propuso la IA a partir de extractos de búsqueda, no de su lectura completa.

- Lewis y Fowler, "Microservices": [https://www.martinfowler.com/articles/microservices.html](https://www.martinfowler.com/articles/microservices.html)
- Chris Richardson, "Decompose by subdomain": [https://microservices.io/patterns/decomposition/decompose-by-subdomain.html](https://microservices.io/patterns/decomposition/decompose-by-subdomain.html)
- Chris Richardson, antipatrón "More the merrier": [https://microservices.io/post/antipatterns/2019/05/21/antipattern-more-the-merrier.html](https://microservices.io/post/antipatterns/2019/05/21/antipattern-more-the-merrier.html)
- Mark Richards, "Grains of sand": [https://www.oreilly.com/library/view/microservices-antipatterns-and/9781492042716/ch05.html](https://www.oreilly.com/library/view/microservices-antipatterns-and/9781492042716/ch05.html)
- Ford, Richards y otros, "Software Architecture: The Hard Parts", cap. 7: [https://www.thoughtworks.com/content/dam/thoughtworks/documents/books/bk_software_architecture_hard_parts_ch7_en.pdf](https://www.thoughtworks.com/content/dam/thoughtworks/documents/books/bk_software_architecture_hard_parts_ch7_en.pdf)
- Chris Richardson, "Shared database" y "Database per service": [https://microservices.io/patterns/data/shared-database.html](https://microservices.io/patterns/data/shared-database.html) y [https://microservices.io/patterns/data/database-per-service](https://microservices.io/patterns/data/database-per-service)
- Microsoft, patrón CQRS: [https://learn.microsoft.com/azure/architecture/patterns/cqrs](https://learn.microsoft.com/azure/architecture/patterns/cqrs)

### Decisiones de contrato

**La lista de proyectos devuelve un resumen, no todo.** Aquí sí seguí el consejo de la IA, después de proponer otra cosa. La primera versión del contrato de `GET /projects` traía las diez métricas de cada proyecto. Yo propuse lo contrario: que mandara solo ids y nombres y que el frontend pidiera el detalle de cada uno. La IA me mostró el costo: la tarjeta de la lista muestra estado, CPI, SPI y EAC, y los filtros cuentan sobre todos los proyectos, así que serían tantas peticiones como proyectos solo para abrir la primera pantalla. Quedó un punto medio: la lista trae únicamente lo que usan la tarjeta y los filtros.

**GraphQL, considerado y descartado.** Ese caso me hizo pensar que el proyecto pedía GraphQL más que REST:

> Este caso es lo que me hace pensar que este proyecto necesita mas graphQL que rest

La intuición es válida: traer de más en una pantalla y de menos en otra es el problema que GraphQL resuelve. Lo descarté porque el enunciado fija REST como obligatorio, y porque la app tiene solo dos formas de lectura (la tarjeta de la lista y el detalle), que se resuelven con dos respuestas REST bien recortadas.

**La curva de PV tiene su propio endpoint.** La IA había metido la curva de PV planificado dentro del detalle del proyecto. Yo vi que son dos cálculos distintos: el detalle calcula un solo día, hoy, y la curva calcula todos los días del proyecto. Los separé. Al hacerlo salió una ventaja que no había buscado: la curva depende solo del BAC y de las fechas, así que registrar un avance no obliga a pedirla de nuevo.

**Línea base fija e historial de avances.** Este cambio de modelo lo propuse yo y cambió una regla que ya estaba escrita. Antes, "Editar" corregía nombre, presupuesto y fechas, y cada actualización de avance pisaba la anterior.

Mi prompt:

> pero como medimos el progreso de una actividad sin que se confunda con una edicion, digamos campos como nombre, fechas, valor total, deberian ser inmutables una vez creada la actividad si cambian, es una actividad diferente, pero lo que si cambia es el progreso, y si un usuario se equivoca al escribir el progreso o el valor gastado, eso debe de poder corregirse

Lo que quedó:

- El BAC y las fechas de una actividad son su línea base y no se cambian después de crearla. Si cambian, es otra actividad.
- Cada actualización de avance se guarda como un registro nuevo con su fecha. El valor vigente es el del último.
- Solo se puede corregir el último registro, y corregirlo no cambia su fecha.

En dos puntos acepté lo que propuso la IA en lugar de mi idea inicial. Yo quería que el nombre también fuera inmutable; la IA argumentó que no entra en ninguna fórmula y que borrar una actividad con su historial por un error de ortografía no tiene sentido, y quedó editable. Y yo había planteado que las ediciones también se guardaran como referencias nuevas que el backend resolviera al leer; la IA lo desaconsejó porque equivale a versionar toda la actividad, y la inmutabilidad del BAC y las fechas resolvió lo mismo de forma más simple.

El costo que acepté: un error en el presupuesto o en las fechas al crear obliga a eliminar la actividad y crearla de nuevo. Y el enunciado pide "editar actividades"; aquí editar es cambiar el nombre, registrar avance y corregirlo, no cambiar el presupuesto.

**Los estados de CPI y SPI vienen del API.** Decidir que un CPI menor que 1 es malo es una regla de negocio. Si el frontend comparara el número contra 1, la regla viviría en dos sitios. El frontend solo traduce cada estado a su texto, icono y color.

### Arquitectura del frontend por features

Decidí organizar el frontend por features, divididas por vistas. Mi motivo: hay pocos elementos compartidos, así que agrupar por feature ordena los módulos y las vistas, y hace fácil entender el proyecto y modificarlo. Se lo indiqué a la IA así:

> La decision de la arquitectura de software en el frontedn ya la tengo vamos a hacerlo por features, y dividimos por vistas.

A partir de esa decisión, la IA propuso el detalle y yo elegí entre sus opciones:

- Tres features (`projects`, `project-summary` y `activities`) con cada vista como carpeta adentro, en lugar de una feature por vista.
- Hooks propios para leer y escribir datos, sin librería, para poder explicar cada línea.
- Expo Router para la navegación. Antes de aceptarlo pregunté si Expo rompía la condición del reto de usar React Native. La respuesta de la IA fue que no: Expo es React Native con herramientas encima y Expo Router usa React Navigation por dentro. Con eso lo aprobé.

La IA añadió una regla que no pedí y que acepté: las features no se importan entre sí; lo que dos features necesitan baja a `shared`. Por esa regla, el paso 2 de crear proyecto navega a la pantalla de nueva actividad en lugar de importar su formulario.

También decidí escribir el contrato del API primero, como archivo OpenAPI (`docs/openapi.yaml`), para que backend y frontend se construyan en paralelo contra el mismo contrato.

## 7. Qué haría diferente si repitiera el ejercicio

Planificaría mejor cómo mostrar la información antes de cerrar el contrato del API. Decidí que el backend devolviera todo calculado, y el contrato quedó grande y difícil de entender. En `GET /projects/:id` cada actividad trae 15 campos; entre ellos, un objeto con las 10 métricas y otro con 3 porcentajes sobre el BAC. `docs/openapi.yaml` tiene 765 líneas y 28 esquemas.

Mantendría que las fórmulas EVM vivan en un solo lugar, el backend. Lo que no haría es extender esa regla a valores que solo sirven para dibujar, como el PV, el EV y el AC en porcentaje del BAC. Yo propuse calcularlos en el frontend; la IA recomendó el backend, para que el frontend no hiciera ninguna cuenta, y acepté. Con más tiempo simplificaría el contrato y revisaría qué responsabilidad tiene sentido que tenga el frontend.

### Lo que quedó sin arreglar

Al final recorrí la app en el emulador y encontré tres problemas. Decidí no arreglarlos porque se acabó el tiempo:

- El menú ⋮ del proyecto no se cierra con el botón atrás de Android.
- En "Nueva actividad", después de un error 404, la X no hace nada visible.
- La lista "Todas" de la pestaña Actividades se cierra si falla una recarga y se reintenta.