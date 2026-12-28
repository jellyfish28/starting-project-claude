# SPEC: Claude Advantages Page

## 1. Description

A small web app that presents the main advantages of Claude, Anthropic's AI model, the main Claude Code commands and the user's global skills. It is static and read-only: there are no accounts, forms, API calls or stored data. The project started from the `create-next-app` template.

## 2. Main capabilities

### Advantages overview

The home page (`/`) shows the heading "Main advantages of Claude" and six cards, each with a title and a short description:

| Advantage | Description |
| --- | --- |
| Strong reasoning | Works through complex, multi-step problems and explains how it got there. |
| Excellent at coding | Writes, reviews, debugs and refactors code across whole projects. |
| Long context | Handles large documents and codebases in a single conversation. |
| Natural writing | Drafts, edits and summarizes in a clear voice, in many languages. |
| Vision | Understands images, charts, screenshots and PDFs as well as text. |
| Built with safety in mind | Developed by Anthropic to be helpful, honest and harmless. |

### Commands page

`/commands` shows the heading "Main Claude commands Test" and ten Claude Code slash commands:

| Command | Description |
| --- | --- |
| `/help` | Shows help and the available commands. |
| `/init` | Creates a `CLAUDE.md` file that documents the codebase. |
| `/clear` | Starts a new conversation with empty context. |
| `/compact` | Summarizes the conversation to free up context. |
| `/resume` | Returns to an earlier conversation. |
| `/model` | Switches the model. |
| `/config` | Opens the settings. |
| `/permissions` | Manages which tools are allowed or denied. |
| `/memory` | Edits memory files. |
| `/mcp` | Manages MCP server connections. |

The content is hardcoded in an array in `app/commands/page.tsx`.

### Global skills page

`/skills` shows the heading "Global Claude skills" and the name and description of each skill in `~/.claude/skills`.

- A skill is a direct subfolder that contains a `SKILL.md` file. The name and description come from its YAML frontmatter; if the name is missing or the frontmatter is invalid, the folder name is used.
- The `synced/` folder, which holds skills synced by the Claude app, is not listed.
- Skills are sorted by name.
- If the folder is missing or has no skills, the page shows an empty-state message.
- The list is read when the page is built (and on each request in `bun run dev`). A deployed site therefore shows the skills of the machine that built it, to anyone who can open it.

### Responsive layout

All pages share the same layout, themes and markup.

Cards are shown in one column on narrow screens and in two columns from 640px wide. The content is centered, with a limited maximum width.

### Light and dark themes

The colors follow the operating system or browser color scheme setting. There is no manual theme switch. On the home page the main heading is green and all other text is purple, each in a darker shade on the light theme and a lighter shade on the dark theme.

### Semantic markup

The page uses a `main` landmark, a heading hierarchy (`h1`, then `h2` per card) and a list for the cards. The document language is set to English.

## 3. Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16.1.1 (App Router) |
| UI library | React 19.2.3 |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS 4 (via PostCSS) |
| YAML parsing | `yaml` (skill frontmatter) |
| Fonts | Geist and Geist Mono, loaded with `next/font` |
| Linting | ESLint 9 with `eslint-config-next` |
| Package manager | Bun (`bun.lock`) |

There is no backend, database or authentication.

### Project structure

| Path | Purpose |
| --- | --- |
| `app/layout.tsx` | Root layout: fonts, metadata, global styles |
| `app/page.tsx` | Home page and the list of advantages |
| `app/commands/page.tsx` | Commands page and the list of commands |
| `app/skills/page.tsx` | Global skills page |
| `app/components/card-list-page.tsx` | Page layout shared by all three pages |
| `lib/skills.ts` | Reads the skills folder |
| `app/globals.css` | Tailwind import and theme variables |
| `public/` | Static SVG assets from the template |

### Running the project

```bash
bun install
bun run dev     # development server at http://localhost:3000
bun run build   # production build
bun run start   # serve the production build
bun run lint    # lint the code
```

## 4. User scenarios

The only user role is an anonymous visitor.

### Scenario 1: Learn about Claude's advantages

1. The visitor opens the home page.
2. They see the heading "Main advantages of Claude".
3. They read the six advantage cards.

**Result:** the visitor gets an overview of Claude's main strengths.

### Scenario 2: Check one specific strength

1. The visitor opens the home page.
2. They scan the card titles for the topic they care about, such as "Excellent at coding".
3. They read its description.

**Result:** the visitor finds the answer without any navigation.

### Scenario 3: Read on a phone

1. The visitor opens the page on a narrow screen.
2. The cards are arranged in a single column.
3. They scroll down through all six.

**Result:** all content is readable without horizontal scrolling.

### Scenario 4: Read in dark mode

1. The visitor has dark mode enabled in their system settings.
2. They open the page.

**Result:** the page shows light text on a dark background.

### Scenario 5: Use a screen reader

1. The visitor opens the page with a screen reader.
2. They move between headings or list items.

**Result:** they can jump from one advantage to the next.

## 5. Current limitations

- The page title and meta description are still the template defaults ("Create Next App", "Generated by create next app").
- The advantages and commands are hardcoded, so changing them requires a code change. The skills list of a built site changes only on rebuild.
- There are no links, buttons, search or other interactive elements, so `/commands` and `/skills` are opened by URL.
- There are no automated tests.
