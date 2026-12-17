---
paths:
  - "frontend/**"
---

# Arquitectura del frontend

Aplica a toda tarea que cree o cambie archivos dentro de `frontend/`. Si una tarea no se puede hacer sin romper una de estas reglas, detente y consúltalo: no la rompas por tu cuenta.

El frontend se organiza por features, divididas por vistas.

El código vive en `frontend/src`, en tres carpetas con una sola dirección de dependencias:

```
src/app  →  src/features  →  src/shared
(rutas)     (vistas)         (lo común)
```

- `app` solo tiene rutas de Expo Router. Cada archivo de ruta importa una pantalla de una feature y nada más.
- Una feature importa de `shared`. Las features no se importan entre sí: si dos features necesitan lo mismo, eso baja a `shared`.
- `shared` no importa de `features` ni de `app`.
- Cada feature expone sus pantallas por un `index.ts`. `app` importa solo de ese archivo.

Hay tres features y cada vista es una carpeta dentro de la suya:

| Feature | Vistas |
|---|---|
| `features/projects` | `project-list`, `create-project`, `edit-project` |
| `features/project-summary` | la pantalla del resumen y sus vistas `over-time`, `by-activity` y `table` |
| `features/activities` | `activities-tab`, `create-activity`, `update-progress`, `edit-activity` |

Lo que comparten las vistas de una misma feature va en su carpeta `components`.

`shared` tiene: `api` (cliente HTTP, tipos del contrato y una función por endpoint), `hooks` (`useApiQuery`, `useApiMutation`, `useProjectDetail`, `useRefetchOnFocus`, `useNotice` y `useToastMessage`), `ui`, `forms`, `format` y `theme`.

Convenciones:

- Un componente por archivo. Las pruebas van junto al archivo que prueban.
- Las funciones puras (ordenar, filtrar, dar formato) van en archivos propios, sin React.
- El mensaje de error de un `Toast` (por ejemplo, por qué falló un guardado) se guarda con `useToastMessage()`.
- Un aviso de éxito se muestra en la pantalla de destino, no en el formulario: el formulario llama a `setNotice(texto)` antes de navegar y la pantalla de destino llama a `useNotice()`, que lo muestra una sola vez al recibir el foco.
- Las pantallas no llaman a `fetch`: usan los hooks, y los hooks reciben la función del API como argumento.
- Las tres vistas del resumen reciben las mismas props y se registran en `summaryViews.ts`. Una vista nueva es una carpeta nueva y una línea en ese archivo.
- Cada componente recibe solo los datos que usa.

## Lo que el frontend no hace

- No implementa ninguna fórmula EVM. Muestra lo que devuelve el API.
- No muestra indicadores antes de guardar un formulario.
- No convierte un `null` del API en `0`: lo muestra como N/A.
- No comunica un estado solo con color: siempre lleva texto e icono.

## Verificación contra el artifact

El diseño de la app está en un artifact, que es la fuente de verdad de cómo se ve y cómo se recorre cada pantalla:

https://claude.ai/artifact/UBjLEnPJKQTLQk8FXAEoNP

Toda tarea que cree o cambie una vista se verifica contra ese artifact antes de darse por terminada:

1. Abre el artifact y ubica los tableros de la vista. La hoja "Proyectos" tiene la lista, crear, editar y el resumen; la hoja "Actividades" tiene la pestaña de actividades y sus flujos.
2. Ejecuta la app y abre la misma vista en un teléfono de 390 × 844.
3. Compara, estado por estado: contenido, orden, textos, y los estados vacío, de carga y de error.
4. Recorre el flujo completo como lo muestra el artifact: de dónde se llega, qué pasa al guardar y a dónde vuelve.
5. Reporta el resultado. Si algo difiere, corrígelo o di qué difiere y por qué.

Reglas de esa verificación:

- El artifact se recorre en modo de reproducción. No se edita: es solo de lectura para estas tareas.
- Si el diseño y una regla de este archivo o de `AGENTS.md` se contradicen, detente y consúltalo.
- Si no puedes ejecutar la app o abrir el artifact, dilo tal cual. No des la vista por verificada.
- Las pruebas automatizadas no reemplazan esta verificación.

## Antes de dar una tarea por terminada

- Ninguna feature importa de otra feature.
- Ningún archivo de `src/app/` tiene lógica ni estilos.
- Ninguna pantalla llama a `fetch`.
- Las gráficas siguen la skill `dataviz`.
- `npm test`, `npm run typecheck` y `npm run lint` pasan.
- La vista está verificada contra el artifact.
