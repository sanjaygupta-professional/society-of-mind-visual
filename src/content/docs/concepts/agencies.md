---
title: "Agencies"
description: "Collections of agents that work together toward a common purpose"
---

# Agencies

An **agency** is a collection of agents that work together to accomplish a task that none could do alone. Agencies are the intermediate level between individual agents and the full society of mind.

## Concept Overview

```mermaid
mindmap
  root((Agency))
    Definition
      Group of agents
      Common purpose
      Coordinated action
    Properties
      Hierarchical structure
      Internal communication
      Emergent capability
    Examples
      BUILDER agency
      VISION agency
      HAND agency
    Relationships
      Contains agents
      Part of larger agencies
      Forms society
```

## The Agency Model

```mermaid
flowchart TB
    subgraph Agency["Agency: BUILDER"]
        direction TB

        subgraph Management["Management Layer"]
            COORD["Coordinator"]
        end

        subgraph Workers["Worker Agents"]
            BEGIN["BEGIN"]
            ADD["ADD"]
            END_A["END"]
        end

        COORD --> BEGIN
        COORD --> ADD
        COORD --> END_A
        BEGIN --> ADD
        ADD --> ADD
        ADD --> END_A
    end

    Goal["🎯 Goal:<br/>Build Tower"] --> Agency
    Agency --> Result["🏗️ Result:<br/>Tower Built"]

    style Agency fill:#fff3e0,stroke:#f57c00
    style Management fill:#ffe0b2
    style Workers fill:#fff8e1
```

## Agency Properties

| Property | Description |
|----------|-------------|
| **Purpose** | Has a goal or function |
| **Hierarchy** | May contain sub-agencies |
| **Coordination** | Agents work together |
| **Emergence** | Capability exceeds parts |
| **Interface** | Has inputs and outputs |

## How Agencies Form

```mermaid
flowchart TB
    subgraph Evolution["Agency Formation"]
        direction TB

        Step1["Individual agents<br/>do separate tasks"]
        Step2["Agents that often work<br/>together get linked"]
        Step3["Links strengthen,<br/>forming an agency"]
        Step4["Agency develops<br/>internal structure"]

        Step1 --> Step2
        Step2 --> Step3
        Step3 --> Step4
    end

    style Step1 fill:#e3f2fd
    style Step2 fill:#bbdefb
    style Step3 fill:#90caf9
    style Step4 fill:#64b5f6
```

## Agencies Within Agencies

A key insight: agencies can contain other agencies, creating hierarchies:

```mermaid
flowchart TB
    subgraph TopAgency["High-Level Agency: PLAY"]
        direction TB

        subgraph MidAgency1["Agency: FIND"]
            F1["LOOK"]
            F2["RECOGNIZE"]
        end

        subgraph MidAgency2["Agency: GET"]
            G1["REACH"]
            G2["GRASP"]
        end

        subgraph MidAgency3["Agency: USE"]
            U1["MANIPULATE"]
            U2["RELEASE"]
        end

        MidAgency1 --> MidAgency2
        MidAgency2 --> MidAgency3
    end

    style TopAgency fill:#e8f5e9
    style MidAgency1 fill:#fff3e0
    style MidAgency2 fill:#fff3e0
    style MidAgency3 fill:#fff3e0
```

## Example: The HAND Agency

```mermaid
flowchart TB
    subgraph HAND["Agency: HAND"]
        direction TB

        subgraph Position["Position Control"]
            REACH["REACH"]
            MOVE["MOVE"]
        end

        subgraph Grip["Grip Control"]
            GRASP["GRASP"]
            HOLD["HOLD"]
            RELEASE["RELEASE"]
        end

        subgraph Sense["Sensing"]
            TOUCH["TOUCH"]
            PRESSURE["PRESSURE"]
        end

        Position <--> Grip
        Grip <--> Sense
        Sense --> Position
    end

    Input["Visual/Goal<br/>Input"] --> HAND
    HAND --> Action["Physical<br/>Action"]

    style HAND fill:#fff3e0
    style Position fill:#e3f2fd
    style Grip fill:#f3e5f5
    style Sense fill:#e8f5e9
```

## Agencies vs. Simple Groups

```mermaid
flowchart LR
    subgraph Group["Simple Group"]
        G1["Agent"]
        G2["Agent"]
        G3["Agent"]
    end

    subgraph Agency["Agency"]
        A1["Agent"]
        A2["Agent"]
        A3["Agent"]
        C["Coordinator"]

        A1 --> C
        A2 --> C
        A3 --> C
    end

    style Group fill:#ffcdd2
    style Agency fill:#c8e6c9
```

The difference: an agency has **organization** and **purpose**, not just proximity.

## Where Agencies Appear in the Book

| Chapter | Context | Key Insight |
|---------|---------|-------------|
| [1.1 Agents of Mind](/chapters/01-prologue/1-1-agents/) | BUILDER example | First agency example |
| [1.3 Society of Mind](/chapters/01-prologue/1-3-society/) | Hierarchy | Agencies within agencies |
| Chapter 2 | Wholes and Parts | Part-whole relationships |
| Chapter 17 | Development | How agencies develop |

## Think About It

- How do you know where one agency ends and another begins?
- Are agencies "real" or just useful descriptions?
- What happens when two agencies conflict?

## Related Concepts

- [Agents](/concepts/agents/) — The building blocks of agencies
- [K-lines](/concepts/k-lines/) — How agencies are activated

## Chapter References

- [1.1 The Agents of Mind](/chapters/01-prologue/1-1-agents/) — BUILDER agency example
- [1.3 The Society of Mind](/chapters/01-prologue/1-3-society/) — Agency hierarchy
