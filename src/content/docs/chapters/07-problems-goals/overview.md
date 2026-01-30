---
title: "Chapter 7: Problems and Goals"
description: "How minds solve problems and pursue goals"
---

# Chapter 7: Problems and Goals

This chapter examines problem-solving — how we set goals, find solutions, and handle obstacles. Minsky introduces "difference-engines" that reduce the gap between current and desired states.

## Chapter Overview

```mermaid
flowchart TB
    subgraph Chapter7["Chapter 7: Problems and Goals"]
        Q["How do minds solve problems?"]

        Q --> A["Goals drive action"]
        Q --> B["Differences detected"]
        Q --> C["Plans reduce gaps"]

        A --> D["Desired states"]
        B --> E["Difference-engines"]
        C --> F["Step-by-step reduction"]
    end

    style Q fill:#ffecb3
    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e9
```

## Visual: Difference-Engines

```mermaid
flowchart LR
    subgraph DiffEngine["Difference-Engine"]
        Current["Current<br/>State"]
        Goal["Goal<br/>State"]

        Current -->|"compare"| Diff["Difference<br/>Detected"]
        Goal -->|"compare"| Diff

        Diff -->|"triggers"| Action["Action to<br/>reduce difference"]

        Action --> Current
    end

    style Current fill:#ffcdd2
    style Goal fill:#e8f5e9
    style Diff fill:#fff9c4
```

## Key Essays

| Essay | Title | Key Idea |
|-------|-------|----------|
| 7.1 | Intelligence | What makes minds smart |
| 7.4 | Problem Solving | General strategies |
| 7.8 | Difference-Engines | Reducing gaps |
| 7.9 | Intentions | Goal-directed behavior |

## Key Themes

- **Goals create direction** — Without goals, no problem
- **Differences drive action** — Gap between is and ought
- **Multiple strategies exist** — Different problems, different approaches
- **Intelligence is resourceful** — Finding ways when blocked

## Related Concepts

- [Agents](/concepts/agents/) - Problem-solving agents
- [K-lines](/concepts/k-lines/) - Remembering solutions
