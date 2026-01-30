# Book to Visual Learning Companion Skill

## Overview

This skill transforms any book (PDF/ebook/text) into an interactive visual learning website with:
- Mermaid diagrams for every concept
- Chapter-by-chapter navigation
- Cross-linked concept pages
- Guided learning paths
- Full-text search

## Prerequisites

Before using this skill, ensure you have:

| Requirement | Version | Purpose |
|-------------|---------|---------|
| **Node.js** | 18.0+ | Runtime for Astro/Starlight |
| **npm** | 9.0+ | Package management |
| **Claude Code** | Latest | Skill execution |
| **Book Content** | — | PDF, EPUB, or text source |

Optional but recommended:
- Basic familiarity with Markdown
- Understanding of Mermaid diagram syntax (Claude handles this, but helps for customization)

## Quick Start

Get up and running in 5 steps:

```
┌─────────────────────────────────────────────────────────────────┐
│  1. INSTALL    →  2. PROMPT    →  3. WAIT    →  4. RUN    →  5. VIEW  │
│    skill           Claude         generation      dev          site   │
└─────────────────────────────────────────────────────────────────┘
```

**Step 1: Install the Skill**
```bash
# Create skill directory and copy as SKILL.md
mkdir -p ~/.claude/skills/book-to-visual-companion
cp skills/book-to-visual-companion.md ~/.claude/skills/book-to-visual-companion/SKILL.md
```

**Step 2: Prompt Claude**
Use the slash command:
```
/book-to-visual-companion
```

Or just describe what you want (Claude will auto-suggest the skill):
```
Create a visual learning companion for "Your Book Title" by Author Name
```

**Step 3: Wait for Generation**
Claude will:
- Analyze book structure
- Create Astro/Starlight project
- Generate chapter content with diagrams
- Set up navigation and cross-links

**Step 4: Run Development Server**
```bash
cd your-book-visual/
npm install
npm run dev
```

**Step 5: View Your Site**
Open `http://localhost:4321` in your browser.

## Skill File Location

The skill source file is located at:

```
skills/book-to-visual-companion.md
```

When installed, it should be at:

```
~/.claude/skills/book-to-visual-companion/SKILL.md
```

The file contains:
- **YAML frontmatter** — name and description for skill discovery
- **Detailed workflow phases** — Analysis → Setup → Content → Diagrams → Navigation → Deploy
- **All content templates** — landing page, chapters, sections, concepts, learning paths
- **Mermaid diagram guidelines** — color palette and diagram type selection
- **Configuration examples** — Astro/Starlight setup
- **Best practices and quality metrics**

To view or customize the skill:
```bash
cat ~/.claude/skills/book-to-visual-companion/SKILL.md
```

## Installation

### Option 1: Install to User Skills Directory (Recommended)

Install the skill to your personal Claude skills directory for use across all projects:

```bash
# Create skill directory (skills require a folder with SKILL.md inside)
mkdir -p ~/.claude/skills/book-to-visual-companion

# Copy the skill file as SKILL.md
cp skills/book-to-visual-companion.md ~/.claude/skills/book-to-visual-companion/SKILL.md
```

**Important:** The skill file must be named `SKILL.md` (uppercase) inside a directory named after the skill. This is how Claude Code discovers skills.

After installation, the skill will appear when you list available skills and can be invoked with:
```
/book-to-visual-companion
```

Or Claude will automatically suggest it when you mention "create visual companion", "book to website", etc.

### Option 2: Install to Project Directory

Keep the skill within a specific project:

```bash
mkdir -p .claude/skills/book-to-visual-companion
cp skills/book-to-visual-companion.md .claude/skills/book-to-visual-companion/SKILL.md
```

### Option 3: Reference in CLAUDE.md (Manual Usage)

If you prefer not to install the skill formally, add a reference in your project's `CLAUDE.md`:

```markdown
## Skills

When creating visual learning companions from books, follow the workflow in:
`skills/book-to-visual-companion.md`
```

This approach requires you to explicitly reference the file when prompting Claude.

## Usage

### Basic Usage

Tell Claude:
```
Create a visual learning companion for [Book Title] by [Author]
```

Or provide a PDF:
```
Here's a PDF of [Book Title]. Create a visual learning companion website for it.
```

### With Specific Instructions

```
Create a visual companion for "Thinking, Fast and Slow" by Daniel Kahneman.
Focus on:
- System 1 vs System 2 concepts
- Cognitive biases
- Decision-making frameworks
```

### From Partial Content

```
I'm reading "Gödel, Escher, Bach" and want visual diagrams for the concepts.
Here are the chapter titles: [list]
Key concepts include: [list]
```

## What Gets Created

```
[book-slug]-visual/
├── src/content/docs/
│   ├── index.mdx              # Landing page
│   ├── chapters/
│   │   ├── 01-[chapter]/
│   │   │   ├── overview.md    # Chapter summary + diagram
│   │   │   ├── 1-1-[section].md
│   │   │   └── 1-2-[section].md
│   │   └── 02-[chapter]/
│   ├── concepts/
│   │   ├── [concept-1].md     # Cross-chapter concept page
│   │   └── [concept-2].md
│   └── paths/
│       └── foundations.md     # Guided learning path
├── astro.config.mjs
├── package.json
├── SPEC.md                    # Full specification
└── CLAUDE.md                  # Dev instructions
```

## Customization

### Diagram Style

The skill uses a consistent color palette:

| Element | Color | Hex |
|---------|-------|-----|
| Basic unit | Light blue | `#e3f2fd` |
| Group | Light orange | `#fff3e0` |
| Result | Light green | `#e8f5e9` |
| Concept | Light purple | `#f3e5f5` |
| Warning | Light red | `#ffcdd2` |
| Highlight | Light yellow | `#fff9c4` |

Modify in `src/styles/custom.css`.

### Navigation Structure

Edit `astro.config.mjs` sidebar to reorganize:
- By chapter (default)
- By theme
- By difficulty
- Custom groupings

### Adding Content

Use the templates in `skills/book-to-visual-companion.md`:
- Chapter overview template
- Section template
- Concept page template
- Learning path template

## Examples

### Books That Work Well

- Technical/academic books with clear concepts
- Philosophy books with interconnected ideas
- Science books explaining theories
- Self-help books with frameworks
- History books with cause-effect relationships

### Sample Prompts

```
"Create visual companion for 'Clean Code' focusing on the SOLID principles"

"Visualize 'Sapiens' by Harari - focus on cognitive revolution, agricultural revolution, and scientific revolution"

"Turn 'The Design of Everyday Things' into a learning site with diagrams for each design principle"
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Astro + Starlight |
| Diagrams | Mermaid |
| Styling | Starlight + Custom CSS |
| Search | Pagefind (built-in) |
| Hosting | Any static host (Vercel, Netlify, GitHub Pages) |

## Reflections from Society of Mind Project

Key learnings applied to this skill:

1. **Structure matters**: Organize by book structure AND by concept
2. **Diagrams first**: Every section needs visual explanation
3. **Progressive reveal**: Build complexity gradually
4. **Cross-linking**: Bidirectional links create knowledge networks
5. **Guided paths**: Not everyone reads linearly
6. **Accessibility**: Dark mode, search, mobile-friendly
7. **Templates**: Consistent structure speeds creation
8. **Color coding**: Visual consistency aids comprehension

## Troubleshooting

### Mermaid Diagrams Not Rendering

**Problem:** Diagrams show as code blocks instead of visuals.

**Solutions:**
1. Ensure `astro-mermaid` is installed:
   ```bash
   npm install astro-mermaid mermaid
   ```
2. Verify it comes BEFORE `starlight` in `astro.config.mjs`:
   ```javascript
   integrations: [
     astroMermaid({ theme: 'default' }),  // ← Must be first
     starlight({ ... }),
   ],
   ```
3. Check diagram syntax—use triple backticks with `mermaid` language identifier

### Build Fails with "Slug Not Found"

**Problem:** Error about missing pages or slugs.

**Solutions:**
- Starlight slugs don't include `/index`—use `chapters/01-prologue/overview` not `chapters/01-prologue/index`
- Verify all files referenced in `astro.config.mjs` sidebar actually exist
- Check for typos in slug paths

### Build Fails with YAML Errors

**Problem:** Frontmatter parsing errors.

**Solutions:**
- Ensure frontmatter has proper `---` delimiters at start and end
- Check for special characters in titles—use quotes: `title: "Gödel's Theorem"`
- Verify no tabs used in frontmatter (use spaces only)

### Site Looks Broken (No Styling)

**Problem:** Content loads but styling is missing.

**Solutions:**
1. Check `customCss` path in `astro.config.mjs` points to existing file
2. Run `npm install` to ensure all dependencies are installed
3. Clear browser cache and restart dev server

### Search Not Working

**Problem:** Pagefind search returns no results.

**Solutions:**
- Search only works in production build, not dev mode
- Run `npm run build && npm run preview` to test search
- Ensure pages have proper frontmatter with `title` and `description`

### Common Command Reference

```bash
# Restart fresh
rm -rf node_modules && npm install

# Full rebuild
rm -rf dist && npm run build

# Check for broken links during build
npm run build 2>&1 | grep -i "error"
```

## Limitations

- Requires book content access (PDF, text, or manual input)
- Complex mathematical notation may need special handling
- Very long books may need phased approach
- Images from original book aren't automatically included

## Contributing

To improve this skill:
1. Use it on different book types
2. Note what works and what doesn't
3. Update templates based on learnings
4. Add new diagram patterns

## License

MIT - Use freely for any book visualization project.
