+++
title = "Paper studies"
image = "img/portfolio/a4-paper.jpg"
date = "2016-11-05T18:25:22+05:30"
weight = 0
description = "A stationery study in scale and proportion, from first sketch to final print."
+++

A letterhead and a business card share the same visual language. The difference in scale changes how much space each element needs.

{{< gallery >}}
  {{< figure src="img/portfolio/a4-paper.jpg" caption="Letterhead" >}}
  {{< figure src="img/portfolio/business-card.jpg" caption="Business card" >}}
{{< /gallery >}}
{{< load-photoswipe >}}

## Print process

```mermaid
flowchart LR
  A[Sketch] --> B[Typeset] --> C[Print proof]
  C --> D{Approved?}
  D -->|Yes| E[Press]
  D -->|No| B
```

{{< details "Proofing notes" >}}
Check the type at **actual size** before signing off on the proof.
{{< /details >}}

{{< mermaid >}}
sequenceDiagram
  Designer->>Printer: Send artwork
  Printer-->>Designer: Return proof
{{< /mermaid >}}

{{< comments >}}
