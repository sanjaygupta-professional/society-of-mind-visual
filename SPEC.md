# Society of Mind Visual Learning Companion

## Project Specification

**Version:** 1.0
**Status:** Active Development
**Book:** "The Society of Mind" by Marvin Minsky (1986)

---

## Overview

A static documentation website that provides visual diagrams (system diagrams + concept maps) to complement Marvin Minsky's "The Society of Mind" book. The site features:

- **Visual diagrams** for each essay using Mermaid
- **Dual navigation** (by chapter and by concept)
- **Guided learning paths** for progressive understanding
- **Cross-references** between related concepts

---

## Tech Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Framework | Astro + Starlight | Static site generation, docs-focused |
| Diagrams | Mermaid (via astro-mermaid) | Text-based, version-controllable diagrams |
| Styling | Starlight defaults + custom CSS | Clean, readable, dark mode support |
| Hosting | Vercel / GitHub Pages | Free static hosting |

---

## Project Structure

```
society-of-mind-visual/
├── src/
│   ├── content/docs/
│   │   ├── index.mdx                 # Landing page
│   │   ├── chapters/                 # Book chapter structure (30 chapters)
│   │   │   ├── 01-prologue/          # ✅ COMPLETE
│   │   │   ├── 02-wholes-parts/
│   │   │   ├── 03-conflict-compromise/
│   │   │   └── ... (all 30 chapters)
│   │   ├── concepts/                 # Concept-based navigation
│   │   │   ├── agents.md             # ✅ COMPLETE
│   │   │   ├── agencies.md           # ✅ COMPLETE
│   │   │   ├── k-lines.md            # ✅ COMPLETE
│   │   │   └── ... (all major concepts)
│   │   └── paths/                    # Guided learning sequences
│   │       ├── foundations.md        # ✅ COMPLETE
│   │       ├── memory-learning.md
│   │       ├── self-consciousness.md
│   │       └── language-thought.md
│   └── styles/
│       └── custom.css
├── astro.config.mjs
├── package.json
├── SPEC.md                           # This file
└── CLAUDE.md                         # Development instructions
```

---

## Complete Chapter Plan

### Part I: Foundations (Chapters 1-5)

#### Chapter 1: Prologue ✅ COMPLETE
**Theme:** Introduction to the Society of Mind theory

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 1.1 | The Agents of Mind | Agents, simple processes | Flowchart, progressive reveal |
| 1.2 | The Mind and Brain | Physical vs functional | Level diagram |
| 1.3 | The Society of Mind | Emergence, cooperation | Full society diagram |

---

#### Chapter 2: Wholes and Parts
**Theme:** Reductionism vs holism, how parts relate to wholes

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 2.1 | Components and Connections | Structure of mind | Component diagram |
| 2.2 | Novelists and Reductionists | Two views of understanding | Comparison diagram |
| 2.3 | Parts and Wholes | Part-whole relationships | Hierarchy diagram |
| 2.4 | Holes and Parts | Missing pieces, context | Negative space diagram |
| 2.5 | Easy Things Are Hard | Complexity paradox | Difficulty scale |
| 2.6 | Are People Machines? | Machine metaphor | Comparison flowchart |

**Concepts to add:** `parts-wholes.md`, `reductionism.md`

---

#### Chapter 3: Conflict and Compromise
**Theme:** How agents disagree and resolve disputes

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 3.1 | Conflict | Agent disagreement | Conflict diagram |
| 3.2 | Noncompromise | Principle of non-compromise | Decision tree |
| 3.3 | Hierarchies | Management structures | Hierarchy diagram |
| 3.4 | Heterarchies | Non-hierarchical organization | Network diagram |
| 3.5 | Destructiveness | Negative behaviors | Process flow |
| 3.6 | Pain and Pleasure Simplified | Basic motivation | Feedback loop |

**Concepts to add:** `conflict.md`, `hierarchies.md`

---

#### Chapter 4: The Self
**Theme:** What is the self? Is there a unified "I"?

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 4.1 | The Self | Illusion of unity | Self-model diagram |
| 4.2 | One Self or Many? | Multiple selves | Multi-agent self |
| 4.3 | The Soul | Traditional views challenged | Comparison |
| 4.4 | The Conservative Self | Resistance to change | Stability diagram |
| 4.5 | Exploitation | Agents exploiting others | Interaction diagram |
| 4.6 | Self-Control | How we control ourselves | Control loop |
| 4.7 | Long-Range Plans | Planning and goals | Timeline diagram |
| 4.8 | Ideals | Values and aspirations | Goal hierarchy |

**Concepts to add:** `self.md`, `identity.md`

---

#### Chapter 5: Individuality
**Theme:** What makes each mind unique

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 5.1 | Circular Causality | Feedback loops | Circular diagram |
| 5.2 | Unanswerable Questions | Limits of introspection | Question tree |
| 5.3 | The Remote-Control Self | Self as controller | Control diagram |
| 5.4 | Personal Identity | What makes you "you" | Identity model |
| 5.5 | Fashion and Style | Individual expression | Style diagram |
| 5.6 | Traits | Personality characteristics | Trait map |
| 5.7 | Permanent Identity | Continuity of self | Timeline |

**Concepts to add:** `individuality.md`

---

### Part II: Mental Processes (Chapters 6-10)

#### Chapter 6: Insight and Introspection
**Theme:** How we understand our own minds

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 6.1 | Consciousness | Awareness | Layer diagram |
| 6.2 | Signals and Signs | Communication | Signal flow |
| 6.3 | Thought-Experiments | Mental simulation | Process diagram |
| 6.4 | B-Brains | Brain within brain | Nested diagram |
| 6.5 | Frozen Reflection | Stopping to think | State diagram |
| 6.6 | Momentary Mental State | Snapshots of mind | State capture |
| 6.7 | The Causal Now | Present moment | Time diagram |
| 6.8 | Thinking Without Thinking | Automatic processes | Parallel processing |
| 6.9 | Heads in the Clouds | Abstract thought | Abstraction levels |
| 6.10 | Worlds Out of Mind | External vs internal | Boundary diagram |
| 6.11 | In-Sight | Understanding | Insight process |
| 6.12 | Internal Communication | Agent messaging | Communication diagram |
| 6.13 | Self-Knowledge | Knowing yourself | Self-model |
| 6.14 | Confusion | Mental disorder | State transition |

**Concepts to add:** `introspection.md`, `consciousness.md`

---

#### Chapter 7: Problems and Goals
**Theme:** How minds solve problems

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 7.1 | Intelligence | What is intelligence? | Multi-factor diagram |
| 7.2 | Uncommon Sense | Beyond common knowledge | Knowledge layers |
| 7.3 | The Puzzle Principle | Problem decomposition | Puzzle diagram |
| 7.4 | Problem Solving | General strategies | Strategy flowchart |
| 7.5 | Learning and Memory | Connection to memory | Learning loop |
| 7.6 | Reinforcement | Reward and punishment | Feedback diagram |
| 7.7 | Local Responsibility | Distributed problem solving | Network diagram |
| 7.8 | Difference-Engines | Reducing differences | Delta diagram |
| 7.9 | Intentions | Goal-directed behavior | Goal tree |
| 7.10 | Genius | Exceptional minds | Comparison |

**Concepts to add:** `problem-solving.md`, `goals.md`

---

#### Chapter 8: A Theory of Memory
**Theme:** K-lines and how memory works

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 8.1 | K-Lines: A Theory of Memory | Core K-line concept | K-line diagram |
| 8.2 | Re-Membering | Reconstructive memory | Assembly diagram |
| 8.3 | Mental States and Dispositions | State representation | State diagram |
| 8.4 | Partial Mental States | Incomplete activation | Partial activation |
| 8.5 | Level-Bands | Memory organization | Band diagram |
| 8.6 | Levels | Abstraction levels | Level hierarchy |
| 8.7 | Fringes | Edge effects | Fringe diagram |
| 8.8 | Societies of Memories | Memory networks | Network diagram |
| 8.9 | Knowledge-Trees | Hierarchical knowledge | Tree diagram |
| 8.10 | Levels and Classifications | Categorization | Classification tree |
| 8.11 | Layers of Societies | Nested societies | Nested diagram |

**Concepts to update:** `k-lines.md` (expand significantly)

---

#### Chapter 9: Summaries
**Theme:** How minds create summaries and abstractions

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 9.1 | Wanting and Liking | Motivation | Motivation diagram |
| 9.2 | Gerrymandering | Boundary manipulation | Boundary diagram |
| 9.3 | Learning from Failure | Error-based learning | Learning loop |
| 9.4 | Enjoying Discomfort | Paradoxical pleasure | Paradox diagram |

**Concepts to add:** `summaries.md`, `abstraction.md`

---

#### Chapter 10: Papert's Principle
**Theme:** Learning through debugging

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 10.1 | Piaget's Experiments | Child development | Development stages |
| 10.2 | Reasoning About Amounts | Quantity reasoning | Comparison diagram |
| 10.3 | Priorities | Ordering importance | Priority queue |
| 10.4 | Papert's Principle | Debugging over building | Principle diagram |
| 10.5 | The Society-of-More | Quantity agents | Society diagram |
| 10.6 | About Piaget's Experiments | Analysis | Experiment diagram |
| 10.7 | The Concept of Concept | Meta-concepts | Concept map |
| 10.8 | Education and Development | Learning process | Development path |
| 10.9 | Learning a Hierarchy | Building structure | Hierarchy building |

**Concepts to add:** `paperts-principle.md`, `development.md`

---

### Part III: Perception and Learning (Chapters 11-15)

#### Chapter 11: The Shape of Space
**Theme:** How we perceive and represent space

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 11.1 | See and Sees | Visual processing | Processing pipeline |
| 11.2 | The Shape of Space | Spatial representation | Space diagram |
| 11.3 | Nearnesses | Spatial relationships | Proximity diagram |
| 11.4 | Innate Geography | Built-in spatial knowledge | Map diagram |
| 11.5 | Sensing Similarities | Pattern matching | Similarity matrix |
| 11.6 | The Centered Self | Ego-centric view | Centered diagram |
| 11.7 | Predestined Learning | Pre-wired learning | Learning pathway |
| 11.8 | Half-Brains | Lateralization | Split diagram |
| 11.9 | Dumbbell Theories | Oversimplification | Critique diagram |

**Concepts to add:** `space-perception.md`

---

#### Chapter 12: Learning Meaning
**Theme:** How we learn what things mean

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 12.1 | A Block-Arch Scenario | Learning from examples | Scenario diagram |
| 12.2 | Learning Meaning | Semantic acquisition | Meaning network |
| 12.3 | Uniframes | Universal structures | Frame diagram |
| 12.4 | Structure and Function | Form and purpose | Dual diagram |
| 12.5 | The Functions of Structures | Structural roles | Function map |
| 12.6 | Accumulation | Building knowledge | Growth diagram |
| 12.7 | Accumulation Strategies | Learning approaches | Strategy comparison |
| 12.8 | Problems of Disunity | Fragmentation | Unity diagram |
| 12.9 | The Interaction-Square | Agent interactions | Interaction matrix |
| 12.10 | How Towers Work | Structural analysis | Tower diagram |
| 12.11 | How Causes Work | Causation | Causal diagram |
| 12.12 | Meaning and Definition | Definitional meaning | Definition network |
| 12.13 | Bridge-Definitions | Connecting concepts | Bridge diagram |

**Concepts to add:** `learning.md`, `meaning.md`

---

#### Chapter 13: Seeing and Believing
**Theme:** Perception and expectation

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 13.1 | Reformulation | Reframing problems | Reformulation diagram |
| 13.2 | Boundaries | Perceptual boundaries | Boundary diagram |
| 13.3 | Seeing and Believing | Perception biases | Belief-perception loop |
| 13.4 | Children's Drawing-Frames | Visual representation | Drawing stages |
| 13.5 | Learning a Script | Behavioral patterns | Script diagram |
| 13.6 | The Frontier Effect | Edge detection | Frontier diagram |
| 13.7 | Duplications | Pattern repetition | Duplication diagram |

**Concepts to add:** `perception.md`, `belief.md`

---

#### Chapter 14: Reformulation
**Theme:** Changing how we think about problems

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 14.1 | Using Reformulations | Strategy change | Transform diagram |
| 14.2 | World of Appearances | Surface vs reality | Appearance diagram |
| 14.3 | Means and Ends | Goal-directed thinking | Means-ends chain |
| 14.4 | The Powers of Reasoning | Logical inference | Reasoning tree |
| 14.5 | Brainstorming | Idea generation | Brainstorm map |
| 14.6 | The Investment Principle | Committing resources | Investment diagram |
| 14.7 | Parts and Holes | Negative space | Part-hole diagram |
| 14.8 | The Power of Negative Thinking | Elimination | Negation diagram |
| 14.9 | The Recursion Principle | Self-reference | Recursion diagram |

**Concepts to add:** `reformulation.md`

---

#### Chapter 15: Consciousness and Memory
**Theme:** The relationship between awareness and memory

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 15.1 | Memory | Memory types | Memory taxonomy |
| 15.2 | Self-Examination | Looking inward | Self-exam diagram |
| 15.3 | Memory | Storage and retrieval | Memory process |
| 15.4 | Memories of Memories | Meta-memory | Nested memory |
| 15.5 | The Immanence Illusion | Feeling of immediacy | Illusion diagram |
| 15.6 | Many Kinds of Memory | Memory categories | Memory types |
| 15.7 | Memory Rearrangements | Memory modification | Rearrangement diagram |
| 15.8 | Anatomy of Memory | Memory structure | Anatomical diagram |
| 15.9 | Interruption and Recovery | Memory disruption | Interrupt diagram |
| 15.10 | Losing Track | Forgetting | Track-loss diagram |
| 15.11 | The Recursion Principle | Self-reference in memory | Recursion loop |

**Concepts to update:** `consciousness.md` (create new)

---

### Part IV: Emotion and Development (Chapters 16-18)

#### Chapter 16: Emotion
**Theme:** The role of emotions in the mind

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 16.1 | Emotion | What are emotions? | Emotion model |
| 16.2 | Mental Growth | Emotional development | Growth diagram |
| 16.3 | Mental Proto-Specialists | Early emotional agents | Specialist diagram |
| 16.4 | Cross-Exclusion | Emotional conflict | Exclusion diagram |
| 16.5 | Avalanche Effects | Emotional cascades | Cascade diagram |
| 16.6 | Motivation | What drives behavior | Motivation flow |
| 16.7 | Exploitation | Using emotions | Exploitation diagram |
| 16.8 | Stimulus vs. Simulus | External vs internal | Comparison diagram |
| 16.9 | Infant Emotions | Early emotions | Development timeline |
| 16.10 | Adult Emotions | Mature emotions | Adult model |

**Concepts to add:** `emotion.md`, `motivation.md`

---

#### Chapter 17: Development
**Theme:** How minds grow and change

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 17.1 | Sequences of Teaching-Selves | Learning stages | Teaching sequence |
| 17.2 | Attachment-Learning | Emotional bonding | Attachment diagram |
| 17.3 | Attachment Simplifies | Simplification | Simplify diagram |
| 17.4 | Functional Autonomy | Independence | Autonomy diagram |
| 17.5 | Developmental Stages | Piaget-inspired stages | Stage diagram |
| 17.6 | Prerequisite of Growth | Requirements | Prerequisite tree |
| 17.7 | Genetic Timetables | Nature's schedule | Timeline diagram |
| 17.8 | Attachment-Images | Mental models of others | Image diagram |
| 17.9 | Different Spans of Memories | Memory timescales | Timescale diagram |
| 17.10 | Intellectual Trauma | Learning blocks | Trauma diagram |
| 17.11 | Intellectual Ideals | Mental models | Ideal diagram |

**Concepts to add:** `development.md` (expand)

---

#### Chapter 18: Reasoning
**Theme:** How minds reason and think logically

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 18.1 | Must Machines Be Logical? | Machine reasoning | Logic comparison |
| 18.2 | Chains of Reasoning | Inference chains | Chain diagram |
| 18.3 | Chaining | Linking inferences | Chaining diagram |
| 18.4 | Logical Chains | Formal logic | Logic chain |
| 18.5 | Strong Arguments | Persuasive reasoning | Argument diagram |
| 18.6 | Magnitude from Multitude | Quantity reasoning | Magnitude diagram |
| 18.7 | What Is a Number? | Number concepts | Number diagram |
| 18.8 | Mathematics Made Hard | Complexity | Complexity diagram |
| 18.9 | Robustness and Recovery | Error handling | Recovery diagram |

**Concepts to add:** `reasoning.md`, `logic.md`

---

### Part V: Language and Thought (Chapters 19-23)

#### Chapter 19: Words and Ideas
**Theme:** The relationship between language and thought

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 19.1 | The Roots of Intention | Language origins | Root diagram |
| 19.2 | The Language-Agency | Language processing | Agency diagram |
| 19.3 | Words and Ideas | Word-concept mapping | Mapping diagram |
| 19.4 | Objects and Properties | Nouns and adjectives | Property diagram |
| 19.5 | Polynemes | Multiple meanings | Polyneme diagram |
| 19.6 | Recognizers | Pattern recognition | Recognizer diagram |
| 19.7 | Weighing Evidence | Decision making | Weight diagram |
| 19.8 | Generalizing | Abstraction | Generalization diagram |
| 19.9 | Recognizing Thoughts | Thought recognition | Thought diagram |
| 19.10 | Closing the Ring | Circular reference | Ring diagram |

**Concepts to add:** `language.md`, `words.md`

---

#### Chapter 20: Context and Ambiguity
**Theme:** How context shapes meaning

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 20.1 | Ambiguity | Multiple meanings | Ambiguity diagram |
| 20.2 | Negotiating Ambiguity | Resolution | Negotiation diagram |
| 20.3 | Visual Ambiguity | Perceptual ambiguity | Visual diagram |
| 20.4 | Locking-In and Weeding-Out | Selection | Lock-weed diagram |
| 20.5 | Micronemes | Fine-grained meaning | Microneme diagram |
| 20.6 | The Nemeic Spiral | Meaning spiral | Spiral diagram |
| 20.7 | Connections | Meaning links | Connection diagram |
| 20.8 | Connection Lines | Neural pathways | Line diagram |
| 20.9 | Distributed Memory | Spread activation | Distribution diagram |

**Concepts to add:** `context.md`, `ambiguity.md`

---

#### Chapter 21: Trans-Frames
**Theme:** How we understand transformations

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 21.1 | The Pronouns of the Mind | Mental pronouns | Pronoun diagram |
| 21.2 | Pronomes | Abstract references | Pronome diagram |
| 21.3 | Trans-Frames | Transformation frames | Trans-frame diagram |
| 21.4 | Communication Among Agents | Inter-agent messages | Communication diagram |
| 21.5 | Automatism | Automatic processing | Automatism diagram |
| 21.6 | Trans-Frame Pronomes | Combined concepts | Combined diagram |
| 21.7 | Generalizing with Pronomes | Abstract generalization | Generalization diagram |
| 21.8 | Attention | Focus mechanisms | Attention diagram |

**Concepts to add:** `trans-frames.md`, `pronouns.md`

---

#### Chapter 22: Expression
**Theme:** How minds express ideas

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 22.1 | Pronomes and Polynemes | Combined concept | Combined diagram |
| 22.2 | Isonomes | Structural similarity | Isonome diagram |
| 22.3 | De-Specializing | Removing specifics | De-specialize diagram |
| 22.4 | Learning and Teaching | Knowledge transfer | Transfer diagram |
| 22.5 | Inference | Drawing conclusions | Inference diagram |
| 22.6 | Expression | Communicating ideas | Expression diagram |
| 22.7 | Causes and Clauses | Linguistic causation | Clause diagram |
| 22.8 | Interruptions | Breaking flow | Interrupt diagram |
| 22.9 | Pronouns and References | Reference resolution | Reference diagram |
| 22.10 | Verbal Expression | Speaking | Verbal diagram |
| 22.11 | Creative Expression | Artistic output | Creative diagram |

**Concepts to add:** `expression.md`

---

#### Chapter 23: Comparisons
**Theme:** How minds compare and contrast

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 23.1 | A World of Differences | Comparison basis | Difference diagram |
| 23.2 | Differences and Duplicates | Same vs different | Duplicate diagram |
| 23.3 | Time Blinking | Temporal comparison | Time diagram |
| 23.4 | More Senses of Similarity | Similarity types | Similarity spectrum |
| 23.5 | Foreign Accents | Unfamiliar patterns | Accent diagram |

**Concepts to add:** `comparison.md`

---

### Part VI: Frames (Chapters 24-26)

#### Chapter 24: Frames
**Theme:** The frame theory of knowledge representation

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 24.1 | The Speed of Thought | Processing speed | Speed diagram |
| 24.2 | Frames of Mind | Mental frames | Frame diagram |
| 24.3 | How Trans-Frames Work | Frame transformations | Transform diagram |
| 24.4 | Default Assumptions | Frame defaults | Default diagram |
| 24.5 | Nonverbal Reasoning | Non-linguistic thought | Nonverbal diagram |
| 24.6 | Direction-Nemes | Spatial direction | Direction diagram |
| 24.7 | Picture-Frames | Visual frames | Picture diagram |
| 24.8 | How Picture-Frames Work | Visual processing | Picture-process diagram |
| 24.9 | Recognizers and Memorizers | Frame components | Component diagram |

**Concepts to add:** `frames.md` (major concept page)

---

#### Chapter 25: Frame-Arrays
**Theme:** Collections of related frames

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 25.1 | One Frame at a Time? | Frame limitation | Single-frame diagram |
| 25.2 | Frame-Arrays | Frame collections | Array diagram |
| 25.3 | The Stationary World | Stable representations | Stability diagram |
| 25.4 | The Sense of Continuity | Perceptual continuity | Continuity diagram |
| 25.5 | Expectations | Predictive frames | Expectation diagram |
| 25.6 | The Frame Idea | Core concept | Frame idea diagram |

**Concepts to add:** `frame-arrays.md`

---

#### Chapter 26: Language-Frames
**Theme:** Frames for understanding language

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 26.1 | Understanding Words | Word comprehension | Word diagram |
| 26.2 | Understanding Stories | Narrative frames | Story diagram |
| 26.3 | Sentence-Frames | Syntactic frames | Sentence diagram |
| 26.4 | A Party-Frame | Social script | Party diagram |
| 26.5 | Story-Frames | Narrative structure | Story-frame diagram |
| 26.6 | Sentence and Nonsense | Meaning vs syntax | Sense diagram |
| 26.7 | Frames for Nouns | Noun frames | Noun diagram |
| 26.8 | Frames for Verbs | Verb frames | Verb diagram |
| 26.9 | Language and Vision | Cross-modal frames | Vision-language diagram |
| 26.10 | Learning Language | Language acquisition | Learning diagram |
| 26.11 | Grammar | Syntactic rules | Grammar diagram |
| 26.12 | Coherent Discourse | Discourse structure | Discourse diagram |

**Concepts to add:** `language-frames.md`

---

### Part VII: Mind and World (Chapters 27-30)

#### Chapter 27: Censors and Jokes
**Theme:** How minds suppress and permit ideas

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 27.1 | Demons | Mental suppressors | Demon diagram |
| 27.2 | Suppressors | Inhibition | Suppressor diagram |
| 27.3 | Censors | Idea filtering | Censor diagram |
| 27.4 | Exceptions to Logic | Non-logical reasoning | Exception diagram |
| 27.5 | Jokes | Humor mechanism | Joke diagram |
| 27.6 | Humor and Censorship | Bypassing censors | Humor diagram |
| 27.7 | Laughter | Physical response | Laughter diagram |
| 27.8 | Good Humor | Beneficial humor | Good-humor diagram |

**Concepts to add:** `censors.md`, `humor.md`

---

#### Chapter 28: The Mind and the World
**Theme:** How minds relate to external reality

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 28.1 | The Mind and the World | Internal-external | World diagram |
| 28.2 | Magnitude and Marketplace | Scale and commerce | Scale diagram |
| 28.3 | Quantity and Quality | Different measures | Measure diagram |
| 28.4 | Mind Over Matter | Mental causation | Causation diagram |
| 28.5 | The Mind and the World | Relationship | Relationship diagram |
| 28.6 | Minds and Machines | AI implications | Machine-mind diagram |
| 28.7 | Individual Identities | Personal identity | Identity diagram |
| 28.8 | Overlapping Minds | Shared cognition | Overlap diagram |

**Concepts to add:** `mind-world.md`

---

#### Chapter 29: The Realms of Thought
**Theme:** Different domains of mental activity

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 29.1 | The Realms of Thought | Thought domains | Realm diagram |
| 29.2 | Several Thoughts at Once | Parallel processing | Parallel diagram |
| 29.3 | Paranomes | Cross-domain concepts | Paranome diagram |
| 29.4 | Cross-Realm Correspondences | Domain mapping | Correspondence diagram |
| 29.5 | The Problem of Fusion | Integration | Fusion diagram |
| 29.6 | Autistic Children | Developmental variation | Development diagram |
| 29.7 | Likenesses and Analogies | Analogical reasoning | Analogy diagram |
| 29.8 | Metaphors | Figurative language | Metaphor diagram |

**Concepts to add:** `thought-realms.md`, `analogy.md`

---

#### Chapter 30: Minds and Machines
**Theme:** Artificial intelligence and the future

| Essay | Title | Key Concepts | Diagram Types |
|-------|-------|--------------|---------------|
| 30.1 | Knowing | What is knowledge? | Knowledge diagram |
| 30.2 | Knowing and Believing | Belief vs knowledge | Belief diagram |
| 30.3 | Mental Models | Internal models | Model diagram |
| 30.4 | World Models | External world models | World-model diagram |
| 30.5 | Knowing Ourselves | Self-knowledge | Self-know diagram |
| 30.6 | Freedom of Will | Free will | Will diagram |
| 30.7 | The Myth of Third-Person | Perspective | Perspective diagram |
| 30.8 | Intelligence and Resourcefulness | Adaptive intelligence | Resource diagram |

**Concepts to add:** `ai.md`, `free-will.md`

---

## Concept Pages Master List

### Core Concepts (Priority 1)
- [x] `agents.md` - The fundamental building blocks
- [x] `agencies.md` - Groups of cooperating agents
- [x] `k-lines.md` - Memory mechanism
- [ ] `frames.md` - Knowledge representation structures
- [ ] `self.md` - The illusion of unified self

### Secondary Concepts (Priority 2)
- [ ] `conflict.md` - Agent disagreement
- [ ] `hierarchies.md` - Management structures
- [ ] `consciousness.md` - Awareness and introspection
- [ ] `emotion.md` - Emotional mechanisms
- [ ] `learning.md` - How minds learn
- [ ] `language.md` - Language processing
- [ ] `reasoning.md` - Logical thinking

### Tertiary Concepts (Priority 3)
- [ ] `perception.md` - Sensory processing
- [ ] `memory.md` - Memory types and processes
- [ ] `development.md` - Mental growth
- [ ] `problem-solving.md` - Solution strategies
- [ ] `analogy.md` - Analogical reasoning
- [ ] `humor.md` - Jokes and laughter

---

## Learning Paths

### Path 1: Foundations ✅ COMPLETE
**Audience:** Newcomers to the book
**Chapters covered:** 1-3
**Duration:** 1-2 hours

### Path 2: Memory and Learning
**Audience:** Those interested in cognition
**Chapters covered:** 8, 12, 15
**Duration:** 2-3 hours
**Status:** Planned

### Path 3: Self and Consciousness
**Audience:** Philosophy-oriented readers
**Chapters covered:** 4, 5, 6, 15
**Duration:** 2-3 hours
**Status:** Planned

### Path 4: Language and Thought
**Audience:** Linguistics and AI enthusiasts
**Chapters covered:** 19, 20, 21, 26
**Duration:** 3-4 hours
**Status:** Planned

### Path 5: Frames and Representation
**Audience:** AI/knowledge representation focus
**Chapters covered:** 24, 25, 26
**Duration:** 2-3 hours
**Status:** Planned

### Path 6: Complete Journey
**Audience:** Dedicated readers
**Chapters covered:** All 30
**Duration:** 15-20 hours
**Status:** Planned

---

## Diagram Standards

### Mermaid Diagram Types Used

| Type | Use Case | Example |
|------|----------|---------|
| `flowchart` | Process flows, agent interactions | Agent → Agency → Mind |
| `mindmap` | Concept overviews | Central concept with branches |
| `graph` | Relationships | Bidirectional connections |
| `sequence` | Temporal processes | Step-by-step interactions |
| `state` | State transitions | Mental state changes |
| `classDiagram` | Structures | Agent class hierarchies |

### Visual Style Guide

- **Agent color:** `#e3f2fd` (light blue)
- **Agency color:** `#fff3e0` (light orange)
- **Concept color:** `#f3e5f5` (light purple)
- **Result/Mind color:** `#e8f5e9` (light green)
- **Warning/Conflict color:** `#ffcdd2` (light red)
- **Highlight color:** `#fff9c4` (light yellow)

### Progressive Reveal Pattern

Each major concept should have a progressive reveal sequence:
1. **Simple** - Single element
2. **Basic** - 2-3 elements connected
3. **Intermediate** - Small group with structure
4. **Full** - Complete diagram with all relationships

---

## Development Phases

### Phase 1: Foundation ✅ COMPLETE
- Chapter 1 content
- Core concepts (agents, agencies, k-lines)
- Foundations learning path
- Project setup

### Phase 2: Early Chapters (Current)
- Chapters 2-5 content
- Conflict, self, individuality concepts
- Update navigation

### Phase 3: Mental Processes
- Chapters 6-10 content
- Introspection, problem-solving concepts
- Memory and Learning path

### Phase 4: Perception and Learning
- Chapters 11-15 content
- Perception, learning concepts
- Self and Consciousness path

### Phase 5: Emotion and Development
- Chapters 16-18 content
- Emotion, development concepts

### Phase 6: Language and Thought
- Chapters 19-23 content
- Language concepts
- Language and Thought path

### Phase 7: Frames
- Chapters 24-26 content
- Frame concept pages
- Frames path

### Phase 8: Mind and World
- Chapters 27-30 content
- Final concepts
- Complete Journey path

### Phase 9: Polish
- Cross-link verification
- Search optimization
- Accessibility review
- Performance optimization

---

## References

- Minsky, Marvin. "The Society of Mind." Simon & Schuster, 1986.
- [Society of Mind - Wikipedia](https://en.wikipedia.org/wiki/Society_of_Mind)
- [The Society of Mind Text Archive](http://aurellem.org/society-of-mind/)
- [Bookey Chapter Summary](https://www.bookey.app/book/the-society-of-mind)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-01-22 | Initial specification with Chapter 1 complete |
