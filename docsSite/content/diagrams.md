+++
title = "Diagrams"
weight = 130
group = "Components"
icon = "diagram"
terms = "mermaid pele flowchart sequence diagram markdown code block"
+++

The theme bundles Pele locally. Only pages containing diagrams load its renderer. When JavaScript is disabled or a diagram is unsupported, readers can still see the source.

## Flowchart

{{< sample "flow" >}}
{{< mermaid >}}
flowchart LR
  A[Sketch] --> B[Set type]
  B --> C[Print proof]
  C --> D{Approved?}
  D -->|Yes| E[Edition]
  D -->|No| B
{{< /mermaid >}}
{{< /sample >}}

## Markdown fence

Use a `mermaid` code fence to reach the same renderer directly from Markdown.

```mermaid
sequenceDiagram
  Designer->>Printer: Artwork
  Printer-->>Designer: Proof
  Designer->>Printer: Approval
```

````md
```mermaid
sequenceDiagram
  Designer->>Printer: Artwork
  Printer-->>Designer: Proof
  Designer->>Printer: Approval
```
````

See [Pele](https://github.com/obsidianmd/pele) for supported diagram types. The renderer ships with the theme and requires no external script tag.
