---
title: "Agents"
description: "The fundamental building blocks of mind - simple processes that together create intelligence"
---

# Agents

**Agents** are the fundamental building blocks in Minsky's theory. An agent is a simple process that does one small thing — receiving inputs and producing outputs — without understanding its role in the larger system.

## Concept Overview

```mermaid
mindmap
  root((Agent))
    Definition
      Simple process
      No intelligence alone
      Input → Output
    Properties
      Specialized function
      No self-awareness
      Triggered by signals
    Relationships
      Forms agencies
      Communicates with other agents
      Part of society
    Examples
      SEE agent
      GRASP agent
      MOVE agent
```

## The Agent Model

```mermaid
flowchart TB
    subgraph Agent["An Agent"]
        direction TB
        Trigger["🔔 Trigger<br/>(activation signal)"]
        Function["⚙️ Function<br/>(what it does)"]
        Output["📤 Output<br/>(result/signal)"]

        Trigger --> Function
        Function --> Output
    end

    subgraph Context["Agent Context"]
        Other["Other Agents"]
        Memory["Memory State"]
    end

    Other <--> Agent
    Memory <--> Agent

    style Agent fill:#e3f2fd,stroke:#1976d2
```

## Key Characteristics

| Characteristic | Description |
|----------------|-------------|
| **Simple** | Does only one small thing |
| **Specialized** | Has a specific function |
| **Reactive** | Responds to triggers |
| **Unaware** | Doesn't know its purpose |
| **Connected** | Linked to other agents |

## Agents vs. Traditional Components

```mermaid
flowchart LR
    subgraph Traditional["Traditional View"]
        P["Part"]
        W["Whole"]
        P --> W
    end

    subgraph Minsky["Minsky's View"]
        A1["Agent"]
        A2["Agent"]
        A3["Agent"]
        AG["Agency"]
        M["Mind"]

        A1 --> AG
        A2 --> AG
        A3 --> AG
        AG --> M
    end

    style Traditional fill:#ffcdd2
    style Minsky fill:#c8e6c9
```

The key difference: agents **interact dynamically** rather than being passive parts. They respond to signals, communicate, and can be activated or suppressed.

## Where Agents Appear in the Book

| Chapter | Context | Key Insight |
|---------|---------|-------------|
| [1.1 Agents of Mind](/chapters/01-prologue/1-1-agents/) | Introduction | Agents as building blocks |
| [1.3 Society of Mind](/chapters/01-prologue/1-3-society/) | Society metaphor | Agents form societies |
| Chapter 2 | Wholes and Parts | Agent hierarchies |
| Chapter 6 | K-lines | Agents in memory |

## Types of Agents (Preview)

As you progress through the book, you'll encounter different types of agents:

```mermaid
flowchart TB
    subgraph Types["Types of Agents"]
        direction TB

        Basic["Basic Agents<br/>(simple functions)"]
        Memory["Memory Agents<br/>(K-lines)"]
        Control["Control Agents<br/>(managers)"]
        Detective["Detector Agents<br/>(recognize patterns)"]
    end

    Basic --> Memory
    Memory --> Control
    Control --> Detective

    style Basic fill:#e3f2fd
    style Memory fill:#fff3e0
    style Control fill:#f3e5f5
    style Detective fill:#e8f5e9
```

## Think About It

- What makes something an "agent" rather than just a "part"?
- Can you identify agents in other systems (computers, organizations, ecosystems)?
- Why might evolution produce minds made of agents?

## Related Concepts

- [Agencies](/concepts/agencies/) — How agents form groups
- [K-lines](/concepts/k-lines/) — How agents remember

## Chapter References

- [1.1 The Agents of Mind](/chapters/01-prologue/1-1-agents/) — First introduction
- [1.3 The Society of Mind](/chapters/01-prologue/1-3-society/) — Agents in society
