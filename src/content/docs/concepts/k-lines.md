---
title: "K-lines"
description: "Knowledge-lines - the mechanism for remembering and reactivating mental states"
---

# K-lines (Knowledge Lines)

**K-lines** are Minsky's proposed mechanism for memory. A K-line is a special kind of agent that, when activated, turns on a set of other agents — essentially recreating a past mental state.

:::note[Preview Concept]
K-lines are introduced later in the book (around Chapter 8), but we include them here because they're fundamental to understanding how the society of mind remembers and learns.
:::

## Concept Overview

```mermaid
mindmap
  root((K-line))
    Definition
      Memory agent
      Connects to other agents
      Reactivates states
    Properties
      Created during experiences
      Partial activation
      Multiple K-lines overlap
    Functions
      Remember
      Recognize
      Learn
    Relationships
      Links agents
      Forms memories
      Enables learning
```

## How K-lines Work

```mermaid
flowchart TB
    subgraph Experience["During an Experience"]
        direction LR
        A1["Agent 1<br/>🟢 active"]
        A2["Agent 2<br/>🟢 active"]
        A3["Agent 3<br/>⚫ inactive"]
        A4["Agent 4<br/>🟢 active"]
    end

    subgraph Formation["K-line Forms"]
        direction TB
        K["K-line"]
        K -.->|connects to| A1
        K -.->|connects to| A2
        K -.->|connects to| A4
    end

    Experience --> Formation

    style A1 fill:#c8e6c9
    style A2 fill:#c8e6c9
    style A3 fill:#e0e0e0
    style A4 fill:#c8e6c9
    style K fill:#fff9c4,stroke:#fbc02d
```

Later, when the K-line is activated:

```mermaid
flowchart TB
    subgraph Recall["K-line Activated"]
        direction TB
        K["K-line<br/>🔔 triggered"]
    end

    subgraph Reactivation["Agents Reactivate"]
        direction LR
        A1["Agent 1<br/>🟢 activates"]
        A2["Agent 2<br/>🟢 activates"]
        A3["Agent 3<br/>⚫ stays off"]
        A4["Agent 4<br/>🟢 activates"]
    end

    K -->|"activates"| A1
    K -->|"activates"| A2
    K -->|"activates"| A4

    Recall --> Reactivation

    style K fill:#fff9c4,stroke:#fbc02d
    style A1 fill:#c8e6c9
    style A2 fill:#c8e6c9
    style A3 fill:#e0e0e0
    style A4 fill:#c8e6c9
```

## The Partial Match Problem

K-lines don't require exact matches. Partial activation leads to recognition and generalization:

```mermaid
flowchart TB
    subgraph Original["Original Memory (Chair A)"]
        K1["K-line: Chair"]
        K1 --> O1["has legs"]
        K1 --> O2["has seat"]
        K1 --> O3["has back"]
        K1 --> O4["is wooden"]
    end

    subgraph New["New Object (Chair B)"]
        N1["has legs ✓"]
        N2["has seat ✓"]
        N3["has back ✓"]
        N4["is metal ✗"]
    end

    subgraph Result["Recognition"]
        R["3/4 match = 'chair'"]
    end

    Original --> Result
    New --> Result

    style K1 fill:#fff9c4
    style R fill:#c8e6c9
```

## Multiple K-lines Overlap

A single moment may have multiple K-lines attached:

```mermaid
flowchart TB
    subgraph Moment["A Moment in Time"]
        A1["See apple"]
        A2["Feel hunger"]
        A3["Smell sweetness"]
        A4["Think 'fruit'"]
    end

    K1["K-line:<br/>'apples'"]
    K2["K-line:<br/>'food'"]
    K3["K-line:<br/>'breakfast'"]

    K1 --> A1
    K1 --> A4

    K2 --> A1
    K2 --> A2
    K2 --> A4

    K3 --> A1
    K3 --> A2
    K3 --> A3

    style K1 fill:#e3f2fd
    style K2 fill:#fff3e0
    style K3 fill:#f3e5f5
```

This explains why memories can be triggered by many different cues!

## K-lines and Learning

```mermaid
flowchart LR
    subgraph Learning["Learning Process"]
        direction TB
        E["Experience<br/>something new"]
        F["Form new<br/>K-line"]
        L["Link to<br/>existing K-lines"]
        I["Integrate into<br/>knowledge"]

        E --> F
        F --> L
        L --> I
    end

    style E fill:#ffcdd2
    style F fill:#fff9c4
    style L fill:#c8e6c9
    style I fill:#b3e5fc
```

## Where K-lines Appear in the Book

| Chapter | Context | Key Insight |
|---------|---------|-------------|
| Chapter 8 | K-lines introduction | Core mechanism |
| Chapter 19 | Words and Ideas | K-lines and language |
| Chapter 20 | Context | K-line hierarchies |

## Think About It

- How might K-lines explain déjà vu?
- What happens when K-lines conflict?
- How do K-lines relate to modern neural network "embeddings"?

## Related Concepts

- [Agents](/concepts/agents/) — What K-lines connect
- [Agencies](/concepts/agencies/) — K-lines across agencies

## Chapter References

- [1.1 The Agents of Mind](/chapters/01-prologue/1-1-agents/) — Agents that K-lines link
- [1.3 The Society of Mind](/chapters/01-prologue/1-3-society/) — Society organization
