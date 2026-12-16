# Prompts log

Prompts enviados a Claude Code, copiados textualmente y en orden cronológico.
Este archivo lo genera automáticamente el hook `.claude/hooks/save-prompt.sh`; no se edita a mano.

## Prompt 1 — 2026-12-16 12:14:07 -0500

Sesión: `backfill-manual`

~~~~
vamos a crear un hook que guarde mis prompts siguienddo las especificaciones de /Users/angel.pedroza/Documents/Personal_Projects/Interview/trycore/evm-project-tracker/docs/Ingeniero_de_Desarrollo_Trycore_Colombia.pdf
~~~~

## Prompt 2 — 2026-12-16 12:49:43 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Vamos primero a investigar los conceptos explicados dentro del documento, de esa forma comprendemos que es lo que queremos mostrar.
~~~~

## Prompt 3 — 2026-12-16 13:03:43 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
claro pero aqui tambien pensando como desarrollador o matematico las variable para ese calculo importan, sobre todo para las iniciales, aqui veo que la variable del tiempo es supuesta. Debemos incluirla, porque lo digo:

La idea es que pensemos como mostrar y guardar estas metricas en un programa informatico, asi que debemos saber que variables son las que debemos obtener en cada etapa del flujo de negocio. Ejemplo: Al inicio tenemos que tener un presupuesto total, una fecha de incio y una fecha de finalizacion. Eso nos dara tiempo del proyecto en dias u horas dependiendo de como se evalue estas metricas de mejor forma.

Ahora, eso puede ser una configuracion incial, para X proyecto, como sabremos que se ha ingresado y gastado? Eso se ingresa manual? En el ejemplo se comprende que debemos decirdirlo, corrigeme si me equivoco, pero bajo ejemplos externos como se ingresa estos datos del avance y costo real.
~~~~

## Prompt 4 — 2026-12-16 13:06:56 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
agreguemos las fechas para calcular el % planificado, y explicame este matiz: "Otro matiz: en el documento el presupuesto (BAC) es por actividad, no por proyecto. El BAC del proyecto es la suma de los de sus actividades."

Porque lo que comprendo es que calculamos el BAC para un proyecto y aumentan los costos a partir de actividades hechas que cuestan algo y se ejecutan X dia y ese dia seria el costo actual sobre su momento en el tiempo
~~~~

## Prompt 5 — 2026-12-16 13:10:49 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
desarrollemos un poco mas los casos borde que me planteas, entiendo que la mayoria es sobre divisiones sobre 0 que no hacen sentido, pero en programacion simplemente puede ser un condicional donde muestre que aun no hay progreso no? Y por tanto los calculos entrar en un valor definido N/A no?
~~~~

## Prompt 6 — 2026-12-16 13:14:25 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Claro, ya lo entiendo, entonces por favor dejemos escrito en el readme la jerarquia de cada metrica y su dependencia. Las diferentes situaciones que propones realmente son dependencias cruzadas de las metricas cuando dependen de otras.
~~~~

## Prompt 7 — 2026-12-16 13:20:07 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Creo que ahora ya comprendemos el problema de negocio, pero nos falta planificar el proceso. Primero, por favor extrae las tecnologias mencionadas en el PDF de como debe construirse el frontend y el backend, hagamos un /superpowers:brainstorming sobre que cosas podemos incluir y que no para realizar el proyecto. Librerias, framesworks etc
~~~~

## Prompt 8 — 2026-12-16 13:26:49 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Primero apliquemos estas reglas como guidelines en AGENTS.md para matener estructuradas las reglas que vamos a ejecutar en el proyecto para cuando ejecutemos multiples agentes
~~~~

## Prompt 9 — 2026-12-16 13:28:43 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Revisa en Jira si podemos entrar o toca realizar algun pago para poner tareas alli
~~~~

## Prompt 10 — 2026-12-16 13:31:48 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
entra a https://www.atlassian.com/es/templates/engineering con /chrome y verifica de los templates que hay cuel nos es mas util para nuestro caso de uso actual
~~~~

## Prompt 11 — 2026-12-16 13:33:55 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Verifica el kanban y muestramelo antes
~~~~

## Prompt 12 — 2026-12-16 13:35:22 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Ya, ese si lo he usado, sin embargo con el plan gratis se le pude poner categorias y dependecias a cada tarea?
~~~~

## Prompt 13 — 2026-12-16 13:42:35 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
crea el proyecto kanban en mi cuenta de Atlassian para este proyecto, vamos a empezar planificando frontend  y despues backend.

Corrigeme si mis supocisiones tienen vacios.

para el frontend vamos a pasar las siguientes etapas:

1. vamos a crear los flujos y pasos en un artifact para visualizar la app previamente a su desarollo, no incluyas login solo flujos de uso
2. Vamos a configurar el entorno local para usar las tecnologias plateadas, asi que crea 1 carpeta frontend y otra carpeta backend y asi separar las responsabilidades como si fueras microservicios
3. En el frontend indica que es react native asi que entiendo que debe ser para dispositivos moviles, por favor confirma si estoy entendiendo mas eso desde las instrucciones
4. Para el backend define las dependencias minimas y ya entraremos a trabajarlo directamente
5. Para la infra, el mongo vamos a levantar un docker-composer file para tener mongo definido para ejecutar el local.

Estos son los parametros generales para empezar a desarrollar, iniciemos por ordenar de forma minima el Jira con estas Epicas, una vez empecemos con el artifact saldran las tareas de del frontend, solo agrega la tarea de creacion del artifact y diseno.

Prioriza la investigacion de react native por si estoy entendiendo mal
~~~~

## Prompt 14 — 2026-12-16 13:48:23 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Ya lo configure, si es mobil, enfoquemonos en desarrollar mobil first y despues revisamos algun otro dispositivo
~~~~

## Prompt 15 — 2026-12-16 13:51:53 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
las tareas basicas para cada epica ya te las describir previamente, por favor comentamelas y ratifica que se debe hacer incialmente en cada una
~~~~

## Prompt 16 — 2026-12-16 13:52:27 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
crea las tareas en Jira primero
~~~~

## Prompt 17 — 2026-12-16 13:56:10 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Agrega descripcion, objetivo y contexto y resultado esperado a cada tarea
~~~~

## Prompt 18 — 2026-12-16 13:58:49 -0500

Sesión: `0ff77e1f-2c3c-4c61-9fa5-6311ad5c2e20`

~~~~
Listo, ahora por favor para las tareas de la epica de definicion de entorno local manda la creacion y desarrollo de todas esas tareas a subagentes.
~~~~
