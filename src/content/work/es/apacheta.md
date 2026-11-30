---
number: "03"
name: Apacheta
summary: Un compañero de saberes que conversa por voz y sin internet, pensado para escuelas rurales de la Puna. Idea en exploración.
stack: [Raspberry Pi 5, Whisper, Piper, Kiwix, Kolibri]
status: soon
year: 2026
link: https://claude.ai/artifact/WDD7xzWjB914QVfXJDMngw
linkType: deck
permalink: apacheta
---

Una apacheta es un montículo de piedras al costado de los caminos andinos: cada viajero que pasa suma la suya. Este proyecto se construye igual, de a poco y a la vista.

## La idea

En muchas escuelas rurales de la Puna el docente llega pocas veces por semana y se trabaja en plurigrado. Apacheta es una caja que escucha preguntas en voz alta y responde, sin internet, a partir de bibliotecas de saberes útiles para vivir ahí: construcción con adobe, agricultura de altura, agua y energía, oficios, y el currículo base.

Para imaginarlo: algo parecido a un asistente de voz como Alexa, pero que funciona sin internet y sin depender de una empresa. Es una idea inicial y la forma puede cambiar.

No reemplaza al docente: extiende su presencia los días en que no puede llegar. El docente define los temas, los horarios y los límites, y revisa cada sesión.

## Cómo funcionaría

1. **Escucha.** Alguien pregunta en voz alta, como en una charla.
2. **Transcribe.** La voz pasa a texto dentro del equipo.
3. **Busca y piensa.** Un modelo de lenguaje chico responde solo a partir de bibliotecas curadas.
4. **Responde.** El texto vuelve a voz, también dentro del equipo.
5. **Registra.** Cada sesión queda guardada para que el docente la revise.

Funciona con un panel solar y una batería. No usa nube, internet ni cuentas de terceros.

## Principios

- **Offline primero.** Se actualiza con un pendrive.
- **Software libre.** Sin licencias ni servicios de terceros.
- **Duradero.** Pensado para frío bajo cero, polvo y altura.
- **Supervisado.** La IA acompaña; el docente decide.
- **Auditable.** Cada respuesta queda registrada y trazada a su fuente. Si algo no está en la biblioteca, la respuesta es "no sé, preguntale a tu docente".

## Antes de construir nada

Los antecedentes muestran que el dispositivo es la parte fácil. OLPC tuvo problemas de mantenimiento, capacitación y soporte; el Plan Ceibal funcionó por el ecosistema que lo sostuvo en el tiempo. Por eso las primeras preguntas no son técnicas: quién lo mantiene, quién lo enseña y quién lo repara.

## Estado

Es una idea en exploración. El hardware es candidato y está todo a validar. La presentación completa, que voy actualizando, está en el link de arriba. El primer paso es un banco de pruebas en una PC: correr todo el software localmente y medir la calidad de las respuestas antes de armar un prototipo.
