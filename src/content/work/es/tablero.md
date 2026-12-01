---
number: "01"
name: Tablero de seguimiento de proyectos
summary: Muestra en una página estática el roadmap, las horas por etapa y rol, el desvío de plazo y el registro RAID. Es la versión abierta de la herramienta que usé para gestionar mi cartera de proyectos.
stack: [HTML, CSS, JavaScript, html2canvas]
status: published
year: 2026
role: diseño · desarrollo · definición de métricas
link: https://github.com/lenumiranda/pm-dashboard-public
permalink: automation-pm-dashboard
demo: /demos/automation-pm-dashboard/
---

Es la versión open source de la herramienta que diseñé y usé para gestionar mi cartera de proyectos de automatización. La demo de abajo funciona con datos ficticios: cuatro cuentas inventadas de retail y logística, con nueve proyectos.

## Problema

En un proyecto de automatización el estado suele estar repartido: el roadmap en una presentación, las horas en un export de la herramienta de carga, los riesgos en una planilla y la fecha comprometida en la cabeza de alguien. Quería responder rápido tres preguntas sobre cada proyecto:

- ¿Estamos en plazo contra el fin planificado?
- ¿Cuánto del esfuerzo estimado ya consumimos, por etapa y por rol?
- ¿Qué nos está bloqueando y quién es responsable?

## Decisiones

- **Una sola página estática.** Sin build, sin backend y sin instalación: se abre `index.html` y funciona. Se puede publicar gratis y adaptar editando JavaScript simple.
- **Sin llamadas de red.** Una Content-Security-Policy las bloquea. Lo que se edita queda en el navegador de quien lo usa.
- **El fin planificado es una línea base.** Se define una vez; cambiarlo exige un motivo y cada cambio queda en un historial.
- **Horas y roles salen del archivo de datos**, no de la interfaz. Lo que se edita en pantalla es lo que el PM decide: roadmap, avance, comentarios, RAID.
- **Vista semanal del portfolio exportable a PNG**, lista para un reporte de estado.
- **Umbrales configurables.** Los cortes del semáforo, las etapas y los feriados están en un archivo de configuración.

## Qué mide

| Métrica | Cálculo | Para qué sirve |
| --- | --- | --- |
| Consumo de horas | Horas consumidas / horas estimadas, por etapa, por rol y total | Ver dónde se está yendo el esfuerzo |
| Avance del roadmap | Días hábiles transcurridos / días hábiles totales | Mide tiempo transcurrido, no trabajo hecho |
| Avance manual | Porcentaje cargado a mano por etapa | Contrastarlo con el tiempo y las horas |
| Desvío de plazo | Fin estimado − fin planificado, en días y en % | Saber cuánto se corrió la fecha |
| Cambios de alcance | Cantidad de cambios en el RAID y su impacto en días | Explicar de dónde viene el desvío |

Con esos datos el tablero asigna a cada proyecto un estado de plazo: en plazo, en riesgo o atrasado. Pasa a atrasado si el desvío supera el umbral o si hay un issue abierto o una etapa bloqueada.

La lectura clave es comparar el consumo de horas con el avance del roadmap de la misma etapa. Si las horas van muy por delante del tiempo, la etapa probablemente necesite más horas de las estimadas.

## Resultados

Reemplazó las planillas manuales de seguimiento de una cartera de cinco cuentas corporativas y se usó en el reporte semanal a clientes y dirección.

## Stack

HTML, CSS y JavaScript sin frameworks. html2canvas para exportar imágenes. Publicado en GitHub Pages.
