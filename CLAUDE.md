# CLAUDE.md - Development Instructions

This file provides context and instructions for Claude when working on the Society of Mind Visual Learning Companion project.

---

## Project Overview

This is an Astro/Starlight documentation site that provides visual diagrams for Marvin Minsky's "The Society of Mind" (1986). The book has 270 essays across 30 chapters.

**Goal:** Make Minsky's complex ideas accessible through visual diagrams and structured navigation.

---

## Quick Start

```bash
# Navigate to project
cd ~/projects/society-of-mind-visual

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/content/docs/
├── index.mdx              # Landing page (splash template)
├── chapters/              # Book chapters (30 total)
│   └── XX-chapter-name/   # Each chapter directory
│       ├── overview.md    # Chapter introduction
│       └── X-Y-essay.md   # Individual essays
├── concepts/              # Cross-chapter concept pages
│   └── concept-name.md
└── paths/                 # Guided learning sequences
    └── path-name.md
```

---

## Content Creation Guidelines

### Adding a New Chapter

1. **Create directory:** `src/content/docs/chapters/XX-chapter-name/`
2. **Create overview:** `overview.md` with chapter introduction
3. **Create essays:** `X-Y-essay-title.md` for each essay
4. **Update sidebar:** Add entries in `astro.config.mjs`
5. **Update concept pages:** Add cross-references
6. **Update paths:** If relevant to any learning path

### Essay File Template

```markdown
---
title: "X.Y Essay Title"
description: "Brief description for search and SEO"
---

# X.Y Essay Title

> "Quote from Minsky's original text if available"

## The Core Insight

[1-2 paragraphs explaining the main idea in accessible language]

## Visual: [Diagram Name]

[Brief explanation of what the diagram shows]

```mermaid
flowchart TB
    [Your diagram here]
```

## [Additional sections as needed]

## Key Takeaways

1. [Point 1]
2. [Point 2]
3. [Point 3]

## Think About It

- [Reflection question 1]
- [Reflection question 2]

## Related

- **Previous:** [Link to previous essay]
- **Next:** [Link to next essay]
- **Concept:** [Link to related concept page]
```

### Concept Page Template

```markdown
---
title: "Concept Name"
description: "Cross-chapter exploration of [concept]"
---

# Concept Name

[Brief definition and importance]

## Concept Overview

```mermaid
mindmap
  root((Concept))
    [Branch 1]
    [Branch 2]
    [Branch 3]
```

## [Main sections explaining the concept]

## Where This Appears in the Book

| Chapter | Context | Key Insight |
|---------|---------|-------------|
| [Ch X](/chapters/...) | ... | ... |

## Related Concepts

- [Concept 1](/concepts/...)
- [Concept 2](/concepts/...)

## Chapter References

- [Essay X.Y](/chapters/...)
```

---

## Mermaid Diagram Guidelines

### Color Palette

Use these consistent colors:

```mermaid
%%{init: {'theme': 'base'}}%%
flowchart LR
    A["Agent<br/>#e3f2fd"] --> B["Agency<br/>#fff3e0"]
    B --> C["Mind/Result<br/>#e8f5e9"]
    D["Concept<br/>#f3e5f5"]
    E["Conflict<br/>#ffcdd2"]
    F["Highlight<br/>#fff9c4"]

    style A fill:#e3f2fd
    style B fill:#fff3e0
    style C fill:#e8f5e9
    style D fill:#f3e5f5
    style E fill:#ffcdd2
    style F fill:#fff9c4
```

### Diagram Types by Use Case

| Purpose | Mermaid Type | When to Use |
|---------|--------------|-------------|
| Agent interactions | `flowchart` | Showing how agents communicate |
| Concept overviews | `mindmap` | Introducing complex topics |
| Hierarchies | `flowchart TB` | Management structures |
| Sequences | `sequence` | Step-by-step processes |
| State changes | `stateDiagram` | Mental state transitions |
| Comparisons | `flowchart LR` | Side-by-side concepts |

### Progressive Reveal Pattern

For complex concepts, create multiple diagrams showing increasing detail:

```markdown
### Level 1: Simple
[Single element diagram]

### Level 2: Basic
[2-3 connected elements]

### Level 3: Intermediate
[Small structured group]

### Level 4: Full
[Complete diagram]
```

---

## Navigation Configuration

### Sidebar Structure (astro.config.mjs)

```javascript
sidebar: [
  {
    label: 'Start Here',
    items: [
      { label: 'Welcome', slug: 'index' },
    ],
  },
  {
    label: 'Chapters',
    items: [
      {
        label: '1. Prologue',
        collapsed: false,  // Expand current chapter
        items: [
          { label: 'Overview', slug: 'chapters/01-prologue/overview' },
          { label: '1.1 Agents of Mind', slug: 'chapters/01-prologue/1-1-agents' },
          // ... more essays
        ],
      },
      // ... more chapters
    ],
  },
  {
    label: 'Concepts',
    items: [
      { label: 'Agents', slug: 'concepts/agents' },
      // ... more concepts
    ],
  },
  {
    label: 'Learning Paths',
    items: [
      { label: 'Foundations', slug: 'paths/foundations' },
      // ... more paths
    ],
  },
],
```

### Adding a New Chapter to Navigation

1. Add new collapsed group under 'Chapters'
2. Set `collapsed: true` for chapters not being actively developed
3. Use consistent slug pattern: `chapters/XX-name/essay-slug`

---

## Cross-Linking Strategy

### Within Essays

- Link to previous/next essays in chapter
- Link to related concept pages
- Link to relevant learning paths

### Within Concept Pages

- Link to all chapters where concept appears
- Link to related concepts
- Include "Where This Appears" table

### Within Learning Paths

- Link to each step's content
- Provide "Check Your Understanding" questions
- Link forward to next path

---

## Writing Style Guidelines

### Tone

- **Accessible:** Explain complex ideas simply
- **Educational:** Help readers understand, not just memorize
- **Engaging:** Use questions and examples
- **Accurate:** Stay true to Minsky's ideas

### Structure

- Start with a quote from Minsky when available
- Lead with the core insight
- Use visuals to reinforce text
- End with takeaways and reflection questions

### Terminology

- **Agent:** Simple process (always lowercase unless starting sentence)
- **Agency:** Group of cooperating agents
- **K-line:** Knowledge-line (hyphenated)
- **Society of Mind:** The full theory (capitalized)
- **Frame:** Knowledge structure (Minsky's specific meaning)

---

## Testing Checklist

Before committing new content:

- [ ] `npm run dev` starts without errors
- [ ] All Mermaid diagrams render correctly
- [ ] Links work (internal and external)
- [ ] Navigation appears correctly in sidebar
- [ ] Page titles and descriptions are set
- [ ] Content follows templates
- [ ] Cross-references are bidirectional
- [ ] `npm run build` succeeds

---

## Common Tasks

### Add Essay for Existing Chapter

```bash
# 1. Create file
touch src/content/docs/chapters/01-prologue/1-4-new-essay.md

# 2. Add frontmatter and content
# 3. Update astro.config.mjs sidebar
# 4. Add links from/to adjacent essays
# 5. Update concept pages if relevant
```

### Add New Concept Page

```bash
# 1. Create file
touch src/content/docs/concepts/new-concept.md

# 2. Add content using template
# 3. Update astro.config.mjs sidebar
# 4. Add references from chapter essays
# 5. Add to related concept pages
```

### Add New Learning Path

```bash
# 1. Create file
touch src/content/docs/paths/new-path.md

# 2. Structure with numbered steps
# 3. Link to relevant essays and concepts
# 4. Add progress tracker
# 5. Update astro.config.mjs sidebar
```

---

## Deployment

### Vercel (Recommended)

```bash
npx vercel
```

### GitHub Pages

1. Set `site` in `astro.config.mjs`
2. Add GitHub Actions workflow
3. Push to main branch

### Manual

```bash
npm run build
# Upload dist/ to any static host
```

---

## Key Files Reference

| File | Purpose |
|------|---------|
| `astro.config.mjs` | Site configuration, sidebar, integrations |
| `src/content/docs/index.mdx` | Landing page |
| `src/styles/custom.css` | Custom styling |
| `SPEC.md` | Full project specification |
| `CLAUDE.md` | This file - development instructions |

---

## Current Status

### Completed ✅

- Chapter 1: Prologue (all 3 essays)
- Core concepts: Agents, Agencies, K-lines
- Learning path: Foundations
- Project setup and configuration

### Next Priority

1. Chapter 2: Wholes and Parts
2. Chapter 3: Conflict and Compromise
3. Expand concept pages
4. Add Memory and Learning path

### Backlog

- Chapters 4-30
- Additional concept pages
- Additional learning paths
- Search optimization
- Interactive features

---

## Notes on the Book

"The Society of Mind" (1986) by Marvin Minsky contains 270 essays across 30 chapters. Each essay is 1-2 pages and self-contained, making them ideal for individual visual treatment.

Key themes:
- **Agents:** Simple processes that together create mind
- **Agencies:** Groups of cooperating agents
- **K-lines:** Memory mechanism connecting agents
- **Frames:** Knowledge representation structures
- **The Self:** Illusion created by agent interactions

The book builds concepts progressively, which is why the learning paths follow this structure.

---

## Troubleshooting

### Mermaid not rendering

1. Check `astro-mermaid` is installed
2. Verify it comes BEFORE `starlight` in config
3. Check syntax in code block

### Slug not found error

- Starlight slugs don't include `/index`
- Use `chapters/01-prologue/overview` not `chapters/01-prologue/index`

### Build fails

1. Check all linked files exist
2. Verify frontmatter YAML syntax
3. Check for unclosed code blocks

---

## Contact

Project repository: `~/projects/society-of-mind-visual`

For the complete chapter plan and specifications, see `SPEC.md`.
