---
title: "4.2 One Self or Many?"
description: "How we have different selves for different contexts"
---

# 4.2 One Self or Many?

## The Core Insight

You're not the same "self" in every situation. At work, with family, with friends, alone — different agents dominate, creating **different selves** that share a body and history.

## Visual: Multiple Selves

```mermaid
flowchart TB
    subgraph Selves["Your Many Selves"]
        Body["One Body"]

        Body --> Work["Work Self<br/>Professional, focused"]
        Body --> Family["Family Self<br/>Nurturing, relaxed"]
        Body --> Friends["Social Self<br/>Playful, open"]
        Body --> Alone["Private Self<br/>Reflective, raw"]
    end

    style Work fill:#e3f2fd
    style Family fill:#e8f5e9
    style Friends fill:#fff3e0
    style Alone fill:#f3e5f5
```

## Visual: Context Activates Different Agents

```mermaid
flowchart LR
    subgraph Context["Context Determines Self"]
        C1["Work meeting"]
        C2["Family dinner"]
        C3["Party with friends"]

        C1 --> A1["PROFESSIONAL agents<br/>active"]
        C2 --> A2["CARE agents<br/>active"]
        C3 --> A3["SOCIAL agents<br/>active"]
    end

    style C1 fill:#e3f2fd
    style C2 fill:#e8f5e9
    style C3 fill:#fff3e0
```

## Visual: Self Transitions

```mermaid
flowchart LR
    subgraph Transition["Changing Selves"]
        W["Work Self"]
        H["Home Self"]

        W -->|"commute"| T["Transition<br/>period"]
        T --> H

        Note["Why we need time<br/>to 'decompress'"]
    end

    style W fill:#e3f2fd
    style H fill:#e8f5e9
    style T fill:#fff9c4
```

## Self State Machine

```mermaid
stateDiagram-v2
    state "Work Self" as Work
    state "Family Self" as Family
    state "Social Self" as Social
    state "Private Self" as Private
    state "Transition" as Trans

    [*] --> Private: Wake up

    Private --> Trans: Leave house
    Trans --> Work: Arrive at office
    Trans --> Social: Meet friends
    Trans --> Family: Arrive home

    Work --> Trans: Leave office
    Social --> Trans: Leave party
    Family --> Trans: Leave home

    Work --> Work: Stay in role
    Family --> Family: Stay in role
    Social --> Social: Stay in role
    Private --> Private: Alone time

    note right of Trans
        Transitions can be
        difficult if rushed
        (role confusion)
    end note
```

## Self Model Comparison

| Self | Dominant Agents | Suppressed Agents | Typical Duration |
|------|-----------------|-------------------|------------------|
| **Work** | Professional, Focus, Status | Playful, Vulnerable | 8-10 hours |
| **Family** | Care, Patience, Teaching | Professional distance | Variable |
| **Social** | Playful, Status-aware, Empathy | Private thoughts | 2-4 hours |
| **Private** | Reflection, Rest, Authenticity | Social masks | Sleep + alone time |

**Technical insight**: Context-switching between selves has overhead — why we need transition time.

## Key Takeaways

1. **Multiple selves coexist** — Different contexts, different you
2. **Context activates agents** — Environment shapes which self emerges
3. **Transitions take time** — Switching selves isn't instant
4. **All selves are "you"** — No single one is more real

## Think About It

- Which "self" do you like best? Why?
- Have you ever felt "not yourself"? What agents were in control?

## Related

- **Previous:** [4.1 The Self](/chapters/04-the-self/4-1-the-self/)
- **Next:** [4.3 The Soul](/chapters/04-the-self/4-3-the-soul/)
