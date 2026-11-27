---
name: intent-diagram-maker
description: Turns systems, flows, and plans into diagrams rendered with Pele. Use when someone asks to see how components, decisions, or states connect.
---

# Diagram with Pele

Choose the diagram that answers the reader's question. Use a flowchart for dependencies or decisions, a sequence diagram for messages and timing, and a state diagram for allowed transitions. Establish labels and edges from the available evidence. Mark inferred paths when the distinction matters.

Render an SVG with [Pele](https://pele.run/api) and deliver it with its editable diagram source. Pele accepts Mermaid grammar as input. The deliverable is the rendered SVG or a Pele-mounted HTML view when the task calls for responsiveness.

Use the project's installed `pele` package when available. Otherwise use a scratch Node project with the official package so diagram rendering leaves app dependencies alone. Read the diagram file as text and call `render(source).svg`. Write the result to an SVG file. For HTML integration, use Pele's `mount` API and show parser errors as plain text.

Inspect the rendered result at the size it will be read. Check edge direction, label fit and contrast. Keep the editable source beside the rendered file.
