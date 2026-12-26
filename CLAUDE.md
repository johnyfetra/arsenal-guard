---
project_name: 'arsenal-guard'
user_name: 'Macbook'
date: '2026-06-11'
sections_completed:
  - technology_stack
  - language_rules
  - framework_rules
  - animation_rules
  - i18n_rules
  - quality_rules
  - workflow_rules
  - anti_patterns
status: 'complete'
optimized_for_llm: true
ide: claude-code
---

# Project Context for AI Agents — Arsenal Guard

_Critical rules and patterns to follow when implementing code. Focus on non-obvious details that would otherwise be missed._

---

## Technology Stack & Versions

| Layer | Technology | Version |
|---|---|---|
| Framework | Astro (SSG) | ^5.18.1 |
| Language | TypeScript (strict) | ^5.9.3 |
| Styling | Tailwind CSS | ^3.4.19 |
| Animations | GSAP + ScrollTrigger | ^3.15.0 |
| Icons | lucide-astro | latest |
| Fonts | @fontsource-variable/plus-jakarta-sans, @fontsource/inter, @fontsource/jetbrains-mono | self-hosted |
| i18n | Custom (src/lib/i18n.ts copy object) | — |
| Content | Astro Content Collections (MDX blog, MD services) | — |
| Validation | Zod | — |
| Deployment | Vercel (static) | — |

---

## Critical Implementation Rules

### Language-Specific Rules

- **TypeScript strict mode** — zero `any`, no implicit returns, explicit types on all public APIs
- **No `!` non-null assertions** — use proper null guards or optional chaining
- **`import type`** for type-only imports (`import type { Lang } from '../../lib/i18n'`)
- Component props defined via `interface Props` inside `---` frontmatter of `.astro` files

### Framework-Specific Rules (Astro)

- **`.astro` components only** — never ship React/Vue/Svelte islands unless explicitly needed; keep bundle minimal
- **`is:inline`** for scripts that must run synchronously in `<head>` (theme detection, `reveal-ready` class); use `<script>` (Vite-bundled) for anything that imports npm packages
- **No hardcoded user-visible text** — all strings come from i18n JSON files via `copy[lang].xxx` or `{lang === 'fr' ? ... : ...}` for inline bilingual
- **Static routes only** — `src/pages/index.astro` (FR default), `src/pages/[...slug].astro` (other locales)
- **Content Collections** — blog articles prefixed by locale number (`01-03` = FR, `11-13` = EN); validate frontmatter with Zod schema in `content/config.ts`
- **Mobile-first** — Tailwind breakpoints: base (mobile) → `sm:` → `md:` → `lg:`

### i18n Rules

- Default locale: **`fr`** (no URL prefix); other locale: `/en/`
- **Single source of truth**: `src/lib/i18n.ts` — `copy` object contains all translations keyed by lang
- `type Lang = 'fr' | 'en'` from `src/lib/i18n.ts`
- Every new page or section **must** have translations in both FR and EN
- SEO: hreflang tags in `<head>` for both locales (handled by `BaseHead`)
- DE/ES/IT are out of scope for v1 (deferred to Phase 4)

### Animation Rules (GSAP System)

All scroll motion lives in `src/scripts/motion.ts`, imported once via `<script>` in `Layout.astro`. The hero bug-hunt game has its own `<script>` in `Hero.astro`.

- **Content visible by default.** The `<head>` inline script adds `.js-motion` to `<html>` only when `prefers-reduced-motion` is off. CSS hides `[data-reveal]` only under `.js-motion`. A 3 s failsafe removes `.js-motion` if `motion.ts` never sets `window.__agMotion`.
- **Hooks (data attributes, no class lists to maintain):**
  - `data-reveal` → fade-up on scroll, batched with `ScrollTrigger.batch` so card rows stagger together. Don't nest `data-reveal` inside another `data-reveal`.
  - `.hero-anim` → direct children rise in on load via pure CSS keyframes (no JS, so hero text/LCP never waits).
  - `data-count="72"` → counts up once on enter. Keep the final value as the element text so it reads correctly without JS.
  - `data-rail` / `data-rail-y` → process line (horizontal desktop / vertical mobile) scrubbed with scroll.
  - `data-float` → gentle infinite bob (badges).
  - `data-speed="0.1"` → light parallax.
- Never use `clearProps` to reveal; animate to explicit values (`opacity: 1, y: 0`).
- Bug-hunt circles are CSS (`stroke-dashoffset` on `.bug.is-found`), so the game works even if GSAP fails.

### CSS / Styling Rules

- **Theme**: light by default, follows `prefers-color-scheme` unless the user picked one (`localStorage.theme`). Toggle sets `data-theme` + `.dark` on `<html>`.
- **Tokens** (RGB triplets in `globals.css`, exposed to Tailwind as `paper`, `sheet`, `ink`, `muted`, `deep`, `accent`, `critical`, `major`, `pass`): deep teal `#0A2526` bands, amber `#FFB547` accent (deliberately not lime: the founder's portfolio johnyftr.com uses lime + FR|EN pills, keep this brand distinct). Use `bg-ink/10`-style alpha modifiers.
- **Fonts**: Plus Jakarta Sans (headings, buttons), Inter (body), JetBrains Mono (ticket IDs, metadata). All self-hosted via `@fontsource`.
- **Building blocks**: `.band` (dark section, add `.band-grid` + `.rounded-band` for hero/page headers), `.card` / `.card-deep` / `.card-glass`, `.pill`, `.icon-dot`, `.btn btn-accent|btn-dark|btn-outline` (use `Button.astro`), `.float-badge`, `.stat-num`, `.marquee`.
- **`@tailwind utilities` is the last line of `globals.css`** so utilities (`hidden`, `!px-4`) override component classes. Keep it last.
- No text in images; the hero "illustration" is real HTML (the bug-hunt checkout).
- **Mobile (<640px)**: card rows use `.snap-row` (horizontal swipe with peek + `.snap-hint`) instead of long stacks; `.mobile-menu` lives outside `<header>` (the header's backdrop-filter would trap a fixed child).

### Code Quality Rules

- `astro check` must pass (zero TypeScript errors)
- `eslint .` must pass (zero lint errors)
- Lighthouse target: ≥ 95 all categories
- WCAG 2.1 AA accessibility — all images have alt text from translations, all interactive elements focusable
- **No external render-blocking scripts**
- **No unnecessary dependencies** — keep bundle minimal, prefer Astro components over JS islands

### Development Workflow Rules

```bash
npm run dev      # Dev server (http://localhost:4321)
npm run build    # Production build → dist/
npm run check    # astro check (TypeScript)
npm run lint     # ESLint
npm run format   # Prettier
npm run preview  # Preview production build
```

- Node ≥ 18 required
- Git branch: `main` is production; rebase-merge workflow (`git pull --rebase`)
- **Before `git pull --rebase`**: stash any unstaged deletions to avoid conflicts
- Vercel deploys automatically from `main`
- **Commit messages**: follow Conventional Commits — `type(scope): description` — imperative, ≤72 chars, no period, no AI signature. Types: `feat`, `fix`, `refactor`, `style`, `chore`, `docs`, `perf`, `test`
- **Context file sync**: `CLAUDE.md`, `AGENTS.md`, `.github/copilot-instructions.md` must always be identical in content. Update all three together, commit in one shot.

---

## Critical Don't-Miss Rules

| Rule | Why it bites you |
|---|---|
| Never use `clearProps` to show hidden elements | `clearProps` only removes GSAP inline styles — CSS class-based `opacity:0` survives. Use `gsap.set(el, { opacity: 1, ... })` instead |
| Never hardcode user-visible text | Both FR/EN locales must match; missing key silently renders `undefined` |
| Don't nest `data-reveal` | Batched reveals would animate the parent and child separately |
| `is:inline` ≠ `<script>` | `is:inline` runs synchronously, can't import npm packages. Use `<script>` for GSAP and any npm import |
| `@tailwind utilities` must stay last in `globals.css` | Otherwise `.btn` beats `hidden` and hidden buttons show on mobile |

---

## BMAD Agent Instructions

This project uses **BMAD Method v6.8.0** with the BMM module. Agents and skills are in `.agents/skills/`.

**Available agents** (invoke by role-playing as them):
- `bmad-agent-analyst` (Mary) — business analysis, research
- `bmad-agent-pm` (John) — product management, PRDs
- `bmad-agent-ux-designer` (Sally) — UX design, user flows
- `bmad-agent-architect` (Winston) — system architecture
- `bmad-agent-dev` (Amelia) — senior software engineer, implementation
- `bmad-agent-tech-writer` (Paige) — documentation

**Orchestration**: I (Claude) act as the BMAD orchestrator interface. User gives high-level needs → I clarify → build a plan → delegate to the appropriate BMAD agent skill.

**Key artifacts** in `_bmad-output/`:
- `project-context.md` — canonical project context (this file is the Claude Code version)
- `planning-artifacts/product-brief.md` — business brief, personas, pricing tiers

**Output folder**: `_bmad-output/` (planning artifacts in `planning-artifacts/`, implementation artifacts in `implementation-artifacts/`)

---

## Usage Guidelines

**For AI Agents:**
- Read this file before implementing any code
- Follow ALL rules exactly as documented — especially the GSAP invariants and i18n requirements
- When in doubt, prefer the more restrictive option
- Update this file if new patterns emerge

**For Humans:**
- Keep this file lean; remove rules that become obvious over time
- Update when technology stack or patterns change
- The BMAD `project-context.md` in `_bmad-output/` is superseded by this file for Claude Code sessions

Last Updated: 2026-12-26
