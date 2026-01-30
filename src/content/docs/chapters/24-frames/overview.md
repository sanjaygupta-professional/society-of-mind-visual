---
title: "Chapter 24: Frames"
description: "Frame theory - how we organize knowledge into structures"
---

# Chapter 24: Frames

This pivotal chapter introduces **frame theory** — one of Minsky's most influential ideas. Frames are data structures for representing stereotyped situations, with slots for expected elements.

## Chapter Architecture

```mermaid
flowchart TB
    subgraph Problem["THE PROBLEM"]
        P["How do we understand new<br/>situations so quickly?"]
    end

    subgraph Solution["FRAME THEORY"]
        S1["We have pre-built<br/>TEMPLATES for situations"]
        S2["Templates have SLOTS<br/>with DEFAULT values"]
        S3["Match situation to frame<br/>fill slots with specifics"]
    end

    subgraph Result["RESULT"]
        R["Rapid understanding by<br/>matching to known patterns"]
    end

    Problem --> Solution --> Result

    style Problem fill:#fff9c4,stroke:#fbc02d,stroke-width:2px
    style Solution fill:#e3f2fd,stroke:#1976d2
    style Result fill:#c8e6c9,stroke:#388e3c,stroke-width:2px
```

## Frame Data Structure

```mermaid
flowchart TB
    subgraph FrameStructure["FRAME: Restaurant"]
        direction TB

        Header["FRAME: RESTAURANT<br/>Type: Situation<br/>Parent: EATING-PLACE"]

        subgraph Slots["SLOTS"]
            S1["location: [place]<br/>default: building"]
            S2["actors: [people]<br/>default: customers, staff"]
            S3["props: [objects]<br/>default: tables, menu, food"]
            S4["actions: [scripts]<br/>default: order→eat→pay"]
            S5["purpose: [goal]<br/>default: eat meal"]
        end

        subgraph SubFrames["LINKED FRAMES"]
            SF1["MENU frame"]
            SF2["WAITER frame"]
            SF3["BILL frame"]
        end

        Header --> Slots
        Slots --> SubFrames
    end

    style Header fill:#fff9c4,stroke:#fbc02d,stroke-width:2px
    style Slots fill:#e3f2fd
    style SubFrames fill:#f3e5f5
```

**Technical insight**: Frames are like object-oriented classes — they have properties (slots), default values, inheritance (parent frames), and can compose with other frames.

## Visual: Frame Structure

```mermaid
flowchart TB
    subgraph Frame["ROOM Frame"]
        F["Frame: ROOM"]

        F --> S1["Slot: WALLS<br/>Default: 4"]
        F --> S2["Slot: FLOOR<br/>Default: flat"]
        F --> S3["Slot: CEILING<br/>Default: above"]
        F --> S4["Slot: DOOR<br/>Default: 1+"]
        F --> S5["Slot: PURPOSE<br/>Default: varies"]
    end

    Note["Slots can be filled with<br/>specific values or defaults"]

    style F fill:#fff9c4
```

## Visual: Frame Activation

```mermaid
flowchart LR
    subgraph Activation["Frame Activation"]
        Input["See: room<br/>with table, chairs"]

        Input --> Match["Match to<br/>DINING ROOM<br/>frame"]

        Match --> Expect["Expect:<br/>• Food<br/>• People eating<br/>• Utensils"]

        Expect --> Understand["Rapid<br/>understanding"]
    end

    style Input fill:#e3f2fd
    style Expect fill:#fff3e0
    style Understand fill:#e8f5e9
```

## Key Themes

- **Frames organize knowledge** — Structured templates
- **Slots have defaults** — Fill in what's expected
- **Quick recognition** — Match situation to frame
- **Frames are everywhere** — Rooms, stories, concepts
