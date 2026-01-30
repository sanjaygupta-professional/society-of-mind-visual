---
title: "Learning Path: Foundations"
description: "A guided journey through the core concepts of Society of Mind"
---

# Learning Path: Foundations

This guided path takes you through the foundational concepts of "The Society of Mind" in a carefully structured sequence. Each step builds on the previous one.

## Path Overview

```mermaid
flowchart LR
    subgraph Path["Foundations Path"]
        direction LR
        S1["1. What is<br/>an Agent?"]
        S2["2. Mind vs<br/>Brain"]
        S3["3. Agencies"]
        S4["4. The Society"]
        S5["5. Review"]

        S1 --> S2
        S2 --> S3
        S3 --> S4
        S4 --> S5
    end

    style S1 fill:#e3f2fd
    style S2 fill:#bbdefb
    style S3 fill:#90caf9
    style S4 fill:#64b5f6
    style S5 fill:#42a5f5
```

---

## Step 1: What is an Agent?

**Goal:** Understand the basic building block of mind

### Read
- [1.1 The Agents of Mind](/chapters/01-prologue/1-1-agents/)

### Key Diagram to Study

```mermaid
flowchart TB
    subgraph Agent["An Agent"]
        Input["📥 Input"]
        Process["⚙️ Process"]
        Output["📤 Output"]

        Input --> Process --> Output
    end

    style Agent fill:#e3f2fd
```

### Check Your Understanding
- [ ] Can you explain what an agent is in one sentence?
- [ ] Why doesn't an agent need to be intelligent?
- [ ] What's the difference between an agent and a brain cell?

### When Ready
Move to: **Step 2: Mind vs Brain**

---

## Step 2: Mind vs Brain

**Goal:** Distinguish between physical and functional descriptions

### Read
- [1.2 The Mind and Brain](/chapters/01-prologue/1-2-brain/)

### Key Diagram to Study

```mermaid
flowchart TB
    Physical["🧠 Physical Level<br/>(neurons)"]
    Functional["⚙️ Functional Level<br/>(agents)"]
    Mental["💭 Mental Level<br/>(thoughts)"]

    Physical --> Functional
    Functional --> Mental

    style Physical fill:#ffcdd2
    style Functional fill:#fff9c4
    style Mental fill:#c8e6c9
```

### Check Your Understanding
- [ ] Why are brain-only explanations insufficient?
- [ ] What level of description do agents represent?
- [ ] Can something be "real" without being physical?

### When Ready
Move to: **Step 3: Agencies**

---

## Step 3: Agencies

**Goal:** See how agents form purposeful groups

### Read
- [Agencies Concept Page](/concepts/agencies/)

### Key Diagram to Study

```mermaid
flowchart TB
    subgraph Agency["Agency: BUILDER"]
        BEGIN["BEGIN"] --> ADD["ADD"]
        ADD --> ADD
        ADD --> END_A["END"]
    end

    Goal["🎯 Goal"] --> Agency
    Agency --> Result["✅ Result"]

    style Agency fill:#fff3e0
```

### Check Your Understanding
- [ ] What makes an agency different from a random group of agents?
- [ ] Can agencies contain other agencies?
- [ ] What role does the "coordinator" play?

### When Ready
Move to: **Step 4: The Society**

---

## Step 4: The Society

**Goal:** See the complete picture of mind as society

### Read
- [1.3 The Society of Mind](/chapters/01-prologue/1-3-society/)

### Key Diagram to Study

```mermaid
flowchart TB
    subgraph Society["Society of Mind"]
        subgraph L1["Agents"]
            A1["·"]
            A2["·"]
            A3["·"]
        end

        subgraph L2["Agencies"]
            AG1["Agency"]
            AG2["Agency"]
        end

        subgraph L3["Higher"]
            H["Purpose"]
        end

        subgraph L4["Mind"]
            M["Experience"]
        end

        L1 --> L2
        L2 --> L3
        L3 --> L4
    end

    style L1 fill:#e3f2fd
    style L2 fill:#fff3e0
    style L3 fill:#f3e5f5
    style L4 fill:#e8f5e9
```

### Check Your Understanding
- [ ] How does intelligence emerge from non-intelligent parts?
- [ ] Why did Minsky choose the metaphor of "society"?
- [ ] What explains internal conflict in this model?

### When Ready
Move to: **Step 5: Review**

---

## Step 5: Review and Reflect

**Goal:** Consolidate your understanding

### Complete Concept Map

```mermaid
flowchart TB
    subgraph Core["Core Concepts"]
        Agent["Agent<br/>(simple process)"]
        Agency["Agency<br/>(purposeful group)"]
        Society["Society<br/>(complete mind)"]

        Agent --> Agency
        Agency --> Society
    end

    subgraph Levels["Levels of Description"]
        Physical["Physical<br/>(brain)"]
        Functional["Functional<br/>(agents)"]
        Mental["Mental<br/>(thoughts)"]

        Physical --> Functional
        Functional --> Mental
    end

    subgraph Key["Key Insight"]
        Emerge["Intelligence<br/>emerges from<br/>interaction"]
    end

    Core --> Key
    Levels --> Key

    style Core fill:#e3f2fd
    style Levels fill:#fff3e0
    style Key fill:#c8e6c9
```

### Reflection Questions

1. **Synthesis:** In your own words, how does Minsky propose that minds work?

2. **Application:** Can you identify "agents" and "agencies" in:
   - A computer operating system?
   - A company organization?
   - Your own habits?

3. **Critique:** What questions does this model raise that it doesn't answer?

### What's Next?

You've completed the Foundations path! You now understand:
- ✅ What agents are
- ✅ How agents differ from neurons
- ✅ How agents form agencies
- ✅ How societies create mind

**Continue with:**
- Read Chapter 2 when it's added
- Explore [K-lines](/concepts/k-lines/) (a preview of memory)
- Return to [Concept Pages](/concepts/agents/) for reference

---

## Path Progress Tracker

Use this to track your progress:

| Step | Topic | Status |
|------|-------|--------|
| 1 | What is an Agent? | ⬜ |
| 2 | Mind vs Brain | ⬜ |
| 3 | Agencies | ⬜ |
| 4 | The Society | ⬜ |
| 5 | Review | ⬜ |

Replace ⬜ with ✅ as you complete each step!
