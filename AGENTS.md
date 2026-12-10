# Giáo Xứ Thánh Tâm Chúa Giêsu (Sacred Heart Parish) — Workspace Rules

This repository is a bilingual (English / Vietnamese) Single Page Application (SPA) for **Sacred Heart of Jesus Christ Parish — Carrollton, TX (Diocese of Dallas)**.

## Core Engineering & UI Alignment Rules

1. **Library-First UI (`shadcn/ui` + `lucide-react`)**
   - Always use `shadcn/ui` primitives from `@/components/ui/*` (`Button`, `Card`, `NavigationMenu`, `Sheet`, `Tabs`, `Accordion`, `Table`, `Pagination`, `Badge`, `Dialog`, `Command`, `Breadcrumb`, `DropdownMenu`, `Separator`, `ScrollArea`, `Input`, `Textarea`, `Select`, `ToggleGroup`).
   - Do **not** build custom dropdowns, custom modals/drawers, custom tab bars, or unstyled `<button>` controls when a `shadcn/ui` component exists.
   - Use `lucide-react` exclusively for UI icons.

2. **Brand Consistency (`DESIGN.md`)**
   - Always reference semantic CSS variables and `@theme` tokens (`bg-primary`, `text-primary-foreground`, `bg-accent`, `text-accent-foreground`, `bg-card`, `border-border`, `text-muted-foreground`) rather than hardcoded arbitrary colors in components.
   - Preserve Sacred Heart's distinctive Vietnamese Catholic identity: Sacred Heart Crimson (`#6E1423`), Deep Sanctuary Burgundy (`#490D17`), Antique Gold (`#C8962E`), Warm Limestone Parchment (`#F8F3E8`), and the Carrollton parish emblem.

3. **iPhone & Android Mobile-First Discipline**
   - Every interactive tap target (buttons, nav links, accordion headers, pagination controls, language switchers) must be at least `44px` (`min-h-11` / `h-11` or equivalent touch padding).
   - Respect iOS safe areas (`env(safe-area-inset-top)`, `env(safe-area-inset-bottom)`) on sticky headers, mobile drawers (`Sheet`), and bottom quick-action bars.
   - Prevent horizontal overflow at `375px` viewport width; inputs must use `text-base` (`16px`) on mobile to prevent iOS Safari zoom-on-focus.

4. **Strict Bilingual Parity (`EN` / `VI`)**
   - Every visible label, heading, navigation item, button, placeholder, and nested page title must use `react-i18next` (`t(...)`) or typed `LocalizedText` (`{ vi: string; en: string }`) helpers.
   - Never hardcode single-language UI copy.

5. **Phased Architecture (Views First -> Auth/Editing Later)**
   - Keep all parish content in typed data modules under `src/data/` and view components under `src/pages/` and `src/components/`.
   - Keep Phase-2 account/CMS integration isolated behind clean routes (`/sign-in`) and typed interfaces so future API/auth wiring does not require refactoring UI components.

## Active Project Skills
- `.agents/skills/parish-ui-governance/SKILL.md`
- `.agents/skills/parish-i18n-bilingual/SKILL.md`
- `.agents/skills/parish-mobile-responsive/SKILL.md`
- Plus official `shadcn/ui` skill rules (`components.json` + `DESIGN.md`).
