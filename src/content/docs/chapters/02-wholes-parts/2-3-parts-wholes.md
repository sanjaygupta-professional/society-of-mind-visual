---
title: "2.3 Parts and Wholes"
description: "The relationship between different levels of organization"
---

# 2.3 Parts and Wholes

## The Core Insight

The relationship between parts and wholes isn't simple. Parts can be wholes at another level, and wholes can be parts of larger systems. Understanding requires seeing multiple levels simultaneously.

## Visual: Levels of Organization

```mermaid
flowchart TB
    subgraph Levels["NESTED ARCHITECTURE"]
        direction TB

        subgraph L1["LEVEL 4: MIND"]
            Mind["Society of Mind<br/>(whole system)"]
        end

        subgraph L2["LEVEL 3: AGENCIES"]
            AG1["Agency A"]
            AG2["Agency B"]
            AG3["Agency C"]
        end

        subgraph L3["LEVEL 2: AGENTS"]
            A1["Agent"]
            A2["Agent"]
            A3["Agent"]
            A4["Agent"]
        end

        subgraph L4["LEVEL 1: PROCESSES"]
            P1["•"]
            P2["•"]
            P3["•"]
            P4["•"]
        end
    end

    Mind --> AG1 & AG2 & AG3
    AG1 --> A1 & A2
    AG2 --> A3
    AG3 --> A4
    A1 --> P1
    A2 --> P2
    A3 --> P3
    A4 --> P4

    style L1 fill:#c8e6c9,stroke:#388e3c,stroke-width:2px
    style L2 fill:#fff3e0,stroke:#f57c00
    style L3 fill:#e3f2fd,stroke:#1976d2
    style L4 fill:#f3e5f5,stroke:#7b1fa2
```

## The Relativity of Parts and Wholes

| Level | Is a WHOLE to... | Is a PART of... |
|-------|------------------|-----------------|
| Process | (base level) | Agent |
| Agent | Process | Agency |
| Agency | Agent | Mind |
| Mind | Agency | (top level) |

**Technical insight**: This is analogous to software architecture — functions compose into modules, modules into services, services into systems.

## Visual: The Part-Whole Hierarchy

```mermaid
flowchart TB
    subgraph Mind["Mind (Whole)"]
        subgraph Agency1["Agency (Whole/Part)"]
            subgraph A1["Agent (Whole/Part)"]
                P1["Process"]
                P2["Process"]
            end
            subgraph A2["Agent"]
                P3["Process"]
            end
        end
        subgraph Agency2["Agency"]
            subgraph A3["Agent"]
                P4["Process"]
            end
        end
    end

    style Mind fill:#e8f5e9
    style Agency1 fill:#fff3e0
    style Agency2 fill:#fff3e0
    style A1 fill:#e3f2fd
    style A2 fill:#e3f2fd
    style A3 fill:#e3f2fd
```

## Properties at Different Levels

```mermaid
flowchart LR
    subgraph Emergence["Emergent Properties"]
        L1["Atoms"] -->|"combine"| L2["Molecules"]
        L2 -->|"organize"| L3["Cells"]
        L3 -->|"specialize"| L4["Organs"]
        L4 -->|"integrate"| L5["Organism"]
    end

    Note["New properties emerge<br/>at each level"]

    style L1 fill:#e3f2fd
    style L2 fill:#bbdefb
    style L3 fill:#90caf9
    style L4 fill:#64b5f6
    style L5 fill:#42a5f5
```

## Key Takeaways

1. **Parts and wholes are relative** — depends on your level of analysis
2. **Each level has its own properties** — not reducible to lower levels alone
3. **Understanding requires multiple levels** — zoom in AND zoom out
4. **Emergence happens between levels** — new properties appear

## Think About It

- At what level do you usually think about yourself?
- Can a part exist without a whole? Can a whole exist without parts?

## Related

- **Previous:** [2.2 Novelists and Reductionists](/chapters/02-wholes-parts/2-2-novelists-reductionists/)
- **Next:** [2.4 Holes and Parts](/chapters/02-wholes-parts/2-4-holes-parts/)
