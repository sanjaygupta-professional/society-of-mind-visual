---
title: "3.2 Noncompromise"
description: "The Principle of Non-Compromise: why averaging often fails"
---

# 3.2 Noncompromise

## The Core Insight

When agents disagree, the obvious solution seems to be compromise — averaging their preferences. But Minsky argues this often produces the **worst possible outcome**. The Principle of Non-Compromise says: choose one approach fully rather than blending.

## Visual: The Problem with Compromise

```mermaid
flowchart TB
    subgraph Problem["Why Averaging Fails"]
        subgraph Input["Two Agents Disagree"]
            A["GO LEFT<br/>Agent"]
            B["GO RIGHT<br/>Agent"]
        end

        subgraph Compromise["Compromise: Average"]
            C["Go... straight?<br/>(into the wall)"]
        end

        subgraph Better["Non-Compromise: Choose"]
            D["Go LEFT fully<br/>(around obstacle)"]
        end

        A --> C
        B --> C
        A -.->|"OR"| D

        style C fill:#ffcdd2
        style D fill:#c8e6c9
    end
```

## Visual: When Compromise Fails

```mermaid
flowchart LR
    subgraph Examples["Compromise Failures"]
        subgraph Ex1["Cooking"]
            E1A["Hot"]
            E1B["Cold"]
            E1C["Lukewarm<br/>(worst)"]
            E1A --> E1C
            E1B --> E1C
        end

        subgraph Ex2["Design"]
            E2A["Bold"]
            E2B["Subtle"]
            E2C["Muddled<br/>(worst)"]
            E2A --> E2C
            E2B --> E2C
        end

        subgraph Ex3["Decision"]
            E3A["Act now"]
            E3B["Wait"]
            E3C["Half-act<br/>(worst)"]
            E3A --> E3C
            E3B --> E3C
        end
    end

    style E1C fill:#ffcdd2
    style E2C fill:#ffcdd2
    style E3C fill:#ffcdd2
```

## Visual: The Non-Compromise Principle

```mermaid
flowchart TB
    subgraph Principle["Principle of Non-Compromise"]
        P1["When agents disagree..."]
        P2["Don't average their preferences"]
        P3["Instead, let one WIN completely"]
        P4["Or bring in a THIRD perspective"]

        P1 --> P2
        P2 --> P3
        P2 --> P4
    end

    subgraph Result["Better Outcomes"]
        R1["Clear action"]
        R2["Full commitment"]
        R3["Can evaluate results"]
    end

    P3 --> Result
    P4 --> Result

    style Principle fill:#fff9c4
    style Result fill:#e8f5e9
```

## Key Takeaways

1. **Averaging often fails** — Produces neither option's benefits
2. **Choose, don't blend** — Full commitment to one approach
3. **Bring in third parties** — Different perspective may resolve conflict
4. **This explains indecision** — We feel torn because compromise doesn't work

## Related

- **Previous:** [3.1 Conflict](/chapters/03-conflict-compromise/3-1-conflict/)
- **Next:** [3.3 Hierarchies](/chapters/03-conflict-compromise/3-3-hierarchies/)
