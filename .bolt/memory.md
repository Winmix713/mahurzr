# Project memory

## Product intent & audience

- Developer-facing **GitHub analytics dashboard** built with **Next.js**.
- Four main pages: **Overview** (KPI cards + charts), **Repositories** (search + starring), **Code review** (filtering), **Settings** (accent color customization).
- A migration prompt (`ANALYTICS_DASHBOARD_VITE_PROMPT.md`) was produced to port the same dashboard to a Vite + React stack.

## Brand personality & voice

- Technical, precise, developer-oriented.
- Documentation is structured in Hungarian while the generated dev prompt targets an English-language dev environment.

## Visual design & UX direction

- **Layout:** Sidebar navigation with four top-level pages; detail/side panels and PR (pull-request) panels.
- **Styling:** Single CSS file (no Tailwind); responsive breakpoints tied to the component's own width rather than the viewport.
- **Theming:** Dark mode supported; accent color is user-configurable via Settings.
- **Motion:** Number-count animation on KPI values; `prefers-reduced-motion` respected.
- **Interactions:** Keyboard handling for panel navigation; star/filter/search interactions on relevant pages.

## Decisions, constraints & rationale

- **CSS strategy:** Keep all styles in one file; component-relative breakpoints chosen so the dashboard works without Tailwind.
- **Migration notes (Next.js → Vite):** Remove client-component markers, adjust route aliases, localize avatar images into a project folder, treat number-animation package as optional.
- **Data:** Demo dataset included in the migration prompt with full type definitions and component prop defaults.

## Open questions & assumptions

- Assumption: avatar images are currently remote; porting requires copying them local.
- Unverified: whether the number-animation dependency should be a required or optional package in the Vite version.
- No explicit `.bolt/prompt` is set; all context above is inferred from this turn only.