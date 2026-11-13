---
number: "01"
name: Tablero de gestión de proyectos
summary: Tablero web con métricas de valor ganado (EVM) para seguir avance, horas y desvíos de proyectos de automatización.
stack: [HTML, CSS, JavaScript]
status: published
year: 2026
permalink: tablero-de-gestion-de-proyectos
demoPending: true
# Para embeber la demo: copiá el HTML a public/demos/tablero/index.html,
# borrá "demoPending" y agregá:  demo: /demos/tablero/index.html
# Secciones que faltan escribir (ver PENDIENTES.md): "Qué aprendí".
---

## Problema

Para seguir un proyecto de automatización necesito ver tres cosas a la vez: cuánto se avanzó, cuántas horas se consumieron y cuánto se desvió del plan. Un porcentaje de avance solo no alcanza: no dice si ese avance llegó a tiempo ni cuántas horas costó.

## Decisiones

- **Valor ganado como base.** El tablero no muestra un porcentaje de avance aislado: cruza el avance con el plan y con las horas consumidas.
- **Datos ficticios en la demo.** Nada de lo publicado en este sitio corresponde a proyectos ni a clientes reales.

## Qué mide

El valor ganado compara tres series: lo planificado, lo hecho y lo consumido. De ahí salen los desvíos y los índices.

| Métrica | Cálculo | Pregunta que responde |
| --- | --- | --- |
| Valor planificado (PV) | Trabajo previsto a la fecha | ¿Cuánto debería estar hecho? |
| Valor ganado (EV) | Trabajo terminado, medido contra el plan | ¿Cuánto está hecho? |
| Costo real (AC) | Horas consumidas | ¿Cuánto costó llegar hasta acá? |
| Desvío de cronograma (SV) | EV − PV | ¿Voy adelantada o atrasada? |
| Desvío de costo (CV) | EV − AC | ¿Gasté más o menos de lo previsto? |
| Índices SPI y CPI | EV / PV y EV / AC | ¿Con qué eficiencia avanza el proyecto? |

## Stack

HTML, CSS y JavaScript.
