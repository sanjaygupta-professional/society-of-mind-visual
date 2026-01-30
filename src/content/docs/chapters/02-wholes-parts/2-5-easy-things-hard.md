---
title: "2.5 Easy Things Are Hard"
description: "Why seemingly simple tasks require enormous complexity"
---

# 2.5 Easy Things Are Hard

## The Core Insight

The tasks that seem easiest to us — seeing, walking, recognizing faces — are actually the hardest to understand and replicate. This is because evolution has had millions of years to perfect them, hiding their complexity from our awareness.

## Visual: The Complexity Paradox

```mermaid
flowchart TB
    subgraph Easy["Seems Easy"]
        E1["Walking"]
        E2["Seeing"]
        E3["Recognizing faces"]
        E4["Understanding speech"]
    end

    subgraph Hard["Seems Hard"]
        H1["Chess"]
        H2["Mathematics"]
        H3["Logic puzzles"]
        H4["Programming"]
    end

    subgraph Reality["Actually..."]
        R1["'Easy' tasks need<br/>BILLIONS of neurons"]
        R2["'Hard' tasks need<br/>much less processing"]
    end

    Easy -->|"Require"| R1
    Hard -->|"Require"| R2

    style Easy fill:#e8f5e9
    style Hard fill:#ffcdd2
    style Reality fill:#fff9c4
```

## Complexity Metrics Comparison

| Task | Neurons Required | Evolution Time | AI Difficulty | Human Effort |
|------|-----------------|----------------|---------------|--------------|
| Walking | ~10 billion | 500M years | Very Hard | Effortless |
| Vision | ~30 billion | 500M years | Very Hard | Effortless |
| Face Recognition | ~1 billion | 50M years | Hard | Effortless |
| Chess | ~100 million | 5K years | Easy (1997) | Hard |
| Arithmetic | ~10 million | 5K years | Trivial | Medium |

```mermaid
flowchart LR
    subgraph Paradox["THE MORAVEC PARADOX"]
        direction TB
        M1["High-level reasoning<br/>requires little computation"]
        M2["Low-level sensorimotor skills<br/>require enormous computation"]
        M3["Contrary to intuition!"]
    end

    M1 --> M3
    M2 --> M3

    style Paradox fill:#fff9c4,stroke:#fbc02d,stroke-width:2px
```

**Technical insight**: This is called Moravec's Paradox — named after roboticist Hans Moravec, who observed this reversal in the 1980s.

## Visual: Why "Easy" Is Hard

```mermaid
flowchart LR
    subgraph Walking["Walking Requires"]
        W1["Balance<br/>sensors"]
        W2["Muscle<br/>coordination"]
        W3["Terrain<br/>analysis"]
        W4["Prediction"]
        W5["Recovery<br/>reflexes"]

        W1 --> W2
        W2 --> W3
        W3 --> W4
        W4 --> W5
        W5 --> W1
    end

    style Walking fill:#fff3e0
```

Hundreds of agencies working together every second!

## Visual: Evolution's Head Start

```mermaid
flowchart TB
    subgraph Timeline["Evolutionary Timeline"]
        T1["500M years ago<br/>Basic movement"]
        T2["200M years ago<br/>Vision refinement"]
        T3["50M years ago<br/>Face recognition"]
        T4["100K years ago<br/>Language"]
        T5["5K years ago<br/>Mathematics"]
        T6["50 years ago<br/>Programming"]

        T1 --> T2 --> T3 --> T4 --> T5 --> T6
    end

    Old["Old skills:<br/>Deeply embedded,<br/>seem effortless"]
    New["New skills:<br/>Conscious effort,<br/>seem difficult"]

    T1 --- Old
    T6 --- New

    style Old fill:#e8f5e9
    style New fill:#e3f2fd
```

## Key Takeaways

1. **Ease is an illusion** — hidden complexity underlies "simple" tasks
2. **Evolution hides its work** — we're unaware of ancient machinery
3. **New skills feel harder** — because we're conscious of them
4. **AI reversal** — computers found chess easier than vision

## Think About It

- Why did AI beat humans at chess before it could walk reliably?
- What "easy" skill would be hardest to explain to an alien?

## Related

- **Previous:** [2.4 Holes and Parts](/chapters/02-wholes-parts/2-4-holes-parts/)
- **Next:** [2.6 Are People Machines?](/chapters/02-wholes-parts/2-6-are-people-machines/)
