# AI_PROCESS.md

Registro de cómo usé la IA en esta prueba. Sigue la estructura que pide el enunciado.

Estado del documento: en construcción. Las secciones marcadas como "Pendiente" aún no están escritas. Lo que sí está escrito sale de lo que pasó en las sesiones de trabajo; los prompts citados están copiados tal cual, con sus errores de tipeo.

## 1. Herramientas de IA y por qué las elegí

Pendiente.

## 2. Prompts enviados

Todos los prompts están en `docs/PROMPTS_LOG.md`, textuales y en orden cronológico. Los guarda un hook (`.claude/hooks/save-prompt.sh`) cada vez que envío uno, así que no dependen de que yo me acuerde de copiarlos.

Pendiente: decidir si se copian completos aquí o si se deja la referencia a ese archivo.

## 3. Cómo aprendí EVM

Pendiente.

## 4. Decisiones donde no seguí lo que la IA sugirió

### 4.1 Crear un proyecto y su primera actividad: dos peticiones, no una

**Qué propuso la IA.** Que `POST /projects` aceptara una lista opcional de actividades y guardara todo o nada. Su argumento: el proyecto es la raíz del agregado y debería nacer completo; con dos peticiones, si falla la segunda queda un proyecto a medias.

**Qué decidí.** Dos peticiones. Crear el proyecto devuelve su `id` y las actividades se crean después, una por petición, con ese `id`.

Mi prompt:

> prefiero que sean 2 peticiones y que retorne el ID del proyecto y con ese ID el frontend sea capaz de crear la actividad, porque al final ese sera el mismo proceso que se hara cuando ya exista el proyecto creado, asi reducimos complejidades innecesarias

**Por qué.** Ya había notado el problema antes de decidir: si el endpoint de crear proyecto también crea actividades, y aparte existe el botón para crear actividades una por una, hay dos caminos para lo mismo. Con dos peticiones hay una sola forma de crear una actividad, exista o no el proyecto desde antes.

**Qué pasó después.** La IA reconoció que mi argumento eliminaba dos cosas que su propuesta traía: los errores anidados (decir cuál actividad de la lista falló) y el caso "lista inválida, no se guarda nada". También señaló una consecuencia que yo no había visto: si el botón final del asistente dispara las dos peticiones y falla la segunda, al reintentar se duplicaría el proyecto. La solución fue cambiar el diseño: el paso 1 del asistente crea el proyecto y el paso 2 es el formulario normal de "Nueva actividad", con la opción de omitirlo. Un proyecto sin actividades es un estado válido del modelo.

### 4.2 Sin vista previa de indicadores en los formularios

**Qué propuso la IA.** En el diseño, el formulario de "Actualizar avance" mostraba un bloque "Así quedan los indicadores al guardar", con el CPI y el SPI recalculados mientras el usuario escribía. Los formularios de crear y editar actividad mostraban el "Avance planificado a hoy" calculado al elegir las fechas.

**Qué decidí.** Quitarlos. Mi prompt, al ver la vista previa:

> claro, garcias por ponerlo, este que esta en la foto que es primer constraint no seria posible, retiralo

Y sobre dónde vive la fórmula:

> Es valida, pero eso lo resolvemos justamente obligando a que exista en un unico lugar y seria el backend

**Por qué.** Para recalcular mientras se escribe, el frontend tendría que implementar las fórmulas EVM. Eso deja la misma regla en dos lugares, y el día que cambie una se desincronizan. Decidí que los indicadores se calculan solo en el backend y que el frontend no implementa ninguna fórmula: muestra lo que devuelve el API.

**Consecuencias en el diseño.** Al crear una actividad no aparece el avance planificado. Al editarla aparece el valor guardado que devuelve el API y, si cambio las fechas, el aviso "Se recalcula al guardar".

### 4.3 Otras correcciones mías a la IA

**Condición de carrera en los casos de uso de escritura.** La IA propuso que cada caso de uso cargara el proyecto, lo cambiara en memoria y lo guardara entero. Le señalé el error:

> ahi el caso de uso esta mal planteado porque solicitudes diferentes pueden generar problemas de carrera, las transacciones deben ser atomicas

La IA reconoció el fallo: dos peticiones simultáneas sobre el mismo proyecto harían que la segunda pisara a la primera. Planteó dos salidas: hacer de cada escritura una sola operación de MongoDB, o mantener cargar, cambiar y guardar con control de versión. Elegí la segunda porque conserva las reglas en el agregado.

**Orden de construcción del backend.** Propuse construir endpoints antes que casos de uso. La IA me corrigió: el endpoint depende del caso de uso, y el caso de uso depende del puerto del repositorio, no de Mongoose. Acepté el orden: carpetas, entidades, puertos, casos de uso y, en paralelo, Mongoose y endpoints.

Pendiente de redactar con el detalle de `docs/PROMPTS_LOG.md`: la gráfica solo de barras que rechacé a favor de una de líneas, el rediseño visual de las pantallas y la pestaña de actividades.

### 4.4 Decisiones durante la implementación

La implementación la hicieron subagentes de IA, cada uno en su rama `feature/*`. La IA principal revisaba cada entrega, la fusionaba en `develop` y me reportaba. Estas son las decisiones de esa etapa en las que intervine:

- **Porcentajes sobre el presupuesto.** Propuse calcular en el frontend el PV, el EV y el AC como porcentaje del BAC, porque solo sirven para dibujar. La IA recomendó el backend, para que el frontend no haga ninguna cuenta y todo número que se muestra salga del API. Acepté, dejando abierta la revisión de la complejidad del contrato.
- **Color de la vista "Por actividad".** Pedí ver las opciones en el artifact antes de decidir. La IA recomendó la opción A; elegí la B, un color por actividad.
- **Fecha de corte en UTC.** La dejé en UTC por sencillez. Al probar la app en el emulador apareció una inconsistencia: el resumen decía "Hoy, 17 dic" y la fecha del último avance decía 16 dic, porque se mostraba con la hora del teléfono. Decidí mostrar también en UTC toda fecha que sale de una hora del sistema.
- **Barra "Listo" y separador decimal.** Un subagente reportó que no podía construir la barra "Listo" sobre el teclado numérico porque la API de React Native está deprecada. Le dije a la IA principal que eso me preocupaba; la IA buscó en el código fuente de React Native 0.88 una propiedad que sí la construye (`inputAccessoryViewButtonLabel`) y la implementó.
- **Un error de la IA que detectaron las pruebas.** Para el separador decimal, la IA cambiaba el punto por coma mientras se escribía. Eso convertía "7.000" (siete mil) en 7. Lo detectaron las pruebas de los formularios al fusionarlos; la IA lo corrigió para que el punto se interprete al leer el número: seguido de tres dígitos agrupa miles, en otro caso es decimal.
- **Mensajes de error en inglés.** Los 400 del API llegan en inglés. Decidí dejarlos así.
- **Avisos de éxito y "Guardar y agregar otra actividad".** La primera entrega de los formularios no los traía. Pedí construir los dos; los avisos los marqué como muy importantes.

## 5. Cómo verifiqué que los cálculos son correctos

Pendiente la parte principal: mi propia verificación de las fórmulas y las pruebas unitarias con valores calculados a mano.

Lo que hay hasta ahora son comprobaciones a mano que hizo la IA sobre los datos de ejemplo del diseño y de los contratos del API, y que me reportó de forma explícita. Las tengo que repetir yo:

| Dato | Cálculo | Resultado |
|---|---|---|
| CPI del proyecto de ejemplo | 6.000 / 8.300 | 0,7229 |
| SPI del proyecto de ejemplo | 6.000 / 8.600 | 0,6977 |
| EAC del proyecto de ejemplo | 24.000 / 0,7229 | 33.200 |
| % planificado del proyecto | 8.600 / 24.000 | 36% |
| % completado del proyecto | 6.000 / 24.000 | 25% |
| % planificado de una actividad en su última actualización | 28 de 60 días | 46,67% |
| CPI de una actividad al corregir su costo de 6.000 a 5.000 | 4.000 / 5.000 | 0,80 (antes 0,67) |
| EAC de esa actividad | 10.000 / 0,80 | 12.500 (antes 15.000) |

Comprobaciones a mano que hizo la IA sobre la app corriendo en el emulador, contra el backend real (17 dic 2026 como fecha de corte):

| Dato | Cálculo | Resultado en pantalla |
|---|---|---|
| PV de una actividad de 5.000, del 7 al 28 dic | 5.000 × 10 / 21 | 2.381 (48%) |
| CPI de esa actividad con 45% y costo 1.500 | 2.250 / 1.500 | 1,50 |
| EAC y VAC de esa actividad | 5.000 / 1,5 y 5.000 − 3.333 | 3.333 y +1.667 |
| SV de esa actividad | 2.250 − 2.381 | −131 |
| PV de un proyecto con dos actividades (3.000 del 7 al 28 dic y 7.000 del 14 al 31 dic) | 3.000 × 10 / 21 + 7.000 × 3 / 17 | 2.664 (27%) |
| CPI y SPI de ese proyecto (EV 1.300, AC 1.400) | 1.300 / 1.400 y 1.300 / 2.664 | 0,93 y 0,49 |
| EAC de ese proyecto | 10.000 / 0,9286 | 10.769 |
| % gastado de una actividad con costo 2.300 y presupuesto 2.000 | 2.300 / 2.000 | 115% |

## 6. Decisión de arquitectura que tomé de forma independiente

### Un solo servicio de backend para proyectos, actividades y cálculo

El enunciado pide un API REST "con un enfoque de microservicios". La pregunta era cuántos servicios y con qué responsabilidad.

**Mi posición de partida.** Proyectos y actividades no se separan:

> Los proyectos nuncan van a ser microservicios separados de las actividades ya que como tu mismo comentaste los proyectos son agregados de las actividades como esta planeado, asi que deberan vivir en el mismo MS y el mismo BC. Asi que no puede existir una actividad sin proyecto, pero puede exitir un proyecto sin actividades

La IA me corrigió un término: yo había llamado a las actividades "value objects" y son entidades dentro del agregado, porque tienen identidad propia.

**Cómo la puse a prueba.** No quería quedarme con mi primera idea sin atacarla:

1. Pedí artículos para verificar la definición de microservicio, porque mi definición era "una única responsabilidad". Las fuentes la matizan: la unidad es la capacidad de negocio o el contexto delimitado, no la entidad ni el verbo. Tomada al pie de la letra, "una responsabilidad" lleva a servicios demasiado pequeños.
2. Le pedí a la IA que argumentara en mi contra, desde la posición de alguien que quiere más de un microservicio. De cinco contraargumentos, los que quedaron en pie fueron el riesgo de que un evaluador vea un solo servicio y lo lea como monolito, y que la tasa de cambio de moneda sí es una capacidad distinta.
3. Propuse yo una alternativa: un servicio de escritura y otro de lectura, con el cálculo en el de lectura. La exploramos en serio: si compartir base de datos es un antipatrón, y cómo compartir el esquema como librería del monorepo de NestJS.

**Qué me hizo descartar la división lectura/escritura.** Escribir los contratos. Al listar los endpoints se vio que todos los GET llevan cálculo, que el servicio de escritura no tendría ningún GET, que los dos servicios expondrían las mismas rutas cambiando solo el verbo, y que hasta el formulario de editar dependería de los dos. Para el frontend sería un solo API partido en dos procesos.

**Decisión.** Un único servicio de backend, separado del frontend:

> ahora viendo estos argumento creo que lo ideal seria un unico repo de backend separado del frontend, cada uno como un servicio separado

El enfoque de microservicios lo cumplo construyendo ese servicio alrededor de una sola capacidad de negocio, con su propia base de datos y su contrato REST. Un segundo servicio solo tendría sentido para una capacidad distinta, como la tasa de cambio, que hoy es un pendiente opcional.

**Fuentes consultadas.** Las propuso la IA a partir de extractos de búsqueda, no de la lectura completa. Pendiente: leerlas completas antes de citarlas en el video.

- Lewis y Fowler, "Microservices": https://www.martinfowler.com/articles/microservices.html
- Chris Richardson, "Decompose by subdomain": https://microservices.io/patterns/decomposition/decompose-by-subdomain.html
- Chris Richardson, antipatrón "More the merrier": https://microservices.io/post/antipatterns/2019/05/21/antipattern-more-the-merrier.html
- Mark Richards, "Grains of sand": https://www.oreilly.com/library/view/microservices-antipatterns-and/9781492042716/ch05.html
- Ford, Richards y otros, "Software Architecture: The Hard Parts", cap. 7: https://www.thoughtworks.com/content/dam/thoughtworks/documents/books/bk_software_architecture_hard_parts_ch7_en.pdf
- Chris Richardson, "Shared database" y "Database per service": https://microservices.io/patterns/data/shared-database.html y https://microservices.io/patterns/data/database-per-service
- Microsoft, patrón CQRS: https://learn.microsoft.com/azure/architecture/patterns/cqrs

### Otras decisiones de contrato de la misma discusión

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

Pendiente.
