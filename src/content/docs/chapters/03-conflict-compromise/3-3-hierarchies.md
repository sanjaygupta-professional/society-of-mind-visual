---
title: "3.3 Hierarchies"
description: "How hierarchical management structures resolve conflicts"
---

# 3.3 Hierarchies

## The Core Insight

One way to resolve conflicts is through **hierarchical management**: higher-level agents make decisions when lower-level agents disagree. This is efficient but has limitations.

## Visual: Hierarchical Resolution

```mermaid
flowchart TB
    subgraph Hierarchy["Hierarchical Conflict Resolution"]
        M["MANAGER Agent"]

        M --> A["Agent A<br/>'Do X!'"]
        M --> B["Agent B<br/>'Do Y!'"]

        A -->|"conflict"| C["Conflict detected"]
        B -->|"conflict"| C

        C -->|"escalate"| M

        M -->|"decides"| D["Decision: Do X"]
    end

    style M fill:#fff9c4
    style A fill:#e3f2fd
    style B fill:#e3f2fd
    style D fill:#e8f5e9
```

## Visual: Management Layers

```mermaid
flowchart TB
    subgraph Layers["Layers of Management"]
        L1["Executive<br/>(long-term goals)"]
        L2["Middle Management<br/>(coordinate agencies)"]
        L3["Supervisors<br/>(direct agents)"]
        L4["Workers<br/>(do tasks)"]

        L1 --> L2
        L2 --> L3
        L3 --> L4
    end

    style L1 fill:#e8f5e9
    style L2 fill:#fff3e0
    style L3 fill:#e3f2fd
    style L4 fill:#f3e5f5
```

## Visual: Hierarchy Benefits and Limits

```mermaid
flowchart LR
    subgraph Benefits["Benefits"]
        B1["Clear authority"]
        B2["Fast decisions"]
        B3["Consistent policy"]
    end

    subgraph Limits["Limitations"]
        L1["Bottlenecks"]
        L2["Manager ignorance"]
        L3["Slow adaptation"]
    end

    H["Hierarchies"] --> Benefits
    H --> Limits

    style Benefits fill:#e8f5e9
    style Limits fill:#ffcdd2
```

## Key Takeaways

1. **Hierarchies resolve conflicts** — Higher levels decide for lower
2. **Efficiency has costs** — Bottlenecks and single points of failure
3. **Managers need not understand** — They just need to choose
4. **Not the only solution** — Heterarchies offer alternatives

## Related

- **Previous:** [3.2 Noncompromise](/chapters/03-conflict-compromise/3-2-noncompromise/)
- **Next:** [3.4 Heterarchies](/chapters/03-conflict-compromise/3-4-heterarchies/)
