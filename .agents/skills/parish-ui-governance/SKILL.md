---
name: parish-ui-governance
description: >-
  Governs UI library alignment, semantic design tokens, and component consistency
  across the Giáo Xứ Thánh Tâm Chúa Giêsu (Sacred Heart Parish) SPA. Use whenever
  creating or updating any view, nested page, layout, navigation bar, or modal.
---

# Parish UI Governance Skill

## Mandatory Component Mapping
Before writing any JSX, check `src/components/ui/` and map every UI pattern to a `shadcn/ui` component:

| UI Pattern | Required Library Component | Never Use |
| :--- | :--- | :--- |
| Primary/Secondary/Ghost actions | `Button` (`@/components/ui/button`) | Raw `<button>` with custom classes |
| Top nav + 20-item Ministry dropdown | `NavigationMenu` (`@/components/ui/navigation-menu`) | Custom hover `<div>` menus |
| Mobile slide-out nav drawer | `Sheet` (`@/components/ui/sheet`) | Custom `fixed inset-0` overlay divs |
| Nested page hierarchy | `Breadcrumb` (`@/components/ui/breadcrumb`) | Plain text slashes |
| Category / sub-view switching | `Tabs` (`@/components/ui/tabs`) | Custom tab button state divs |
| Collapsible ministry / schedule lists | `Accordion` (`@/components/ui/accordion`) | Custom height transitions |
| Language toggle (`EN` / `VI`) | `ToggleGroup` (`@/components/ui/toggle-group`) | Custom pill toggle spans |
| Bulletin / News pagination | `Pagination` (`@/components/ui/pagination`) | Custom `<button>` page lists |
| Mass times / Contribution lists | `Table` (`@/components/ui/table`) | Custom `grid` tables without semantics |
| Parish quick search (`Cmd+K`) | `CommandDialog` (`@/components/ui/command`) | Custom modal search boxes |
| Cards & Sidebar Panels | `Card` (`@/components/ui/card`) | Ad-hoc bordered `div` cards |
| Tags, Mass types, Categories | `Badge` (`@/components/ui/badge`) | Custom status `span` pills |
| Detail previews & Form dialogs | `Dialog` (`@/components/ui/dialog`) | Custom portal overlays |

## Token & Alignment Rules
1. Use semantic Tailwind classes (`bg-primary`, `text-primary-foreground`, `bg-card`, `text-muted-foreground`, `border-border`) and parish theme variables (`bg-[var(--parish-ivory)]`, `text-[var(--parish-gold)]`).
2. Keep consistent card rhythm: `CardHeader` + `CardTitle` + `CardContent` with uniform border radius (`rounded-xl`) and subtle shadow (`shadow-xs`).
3. Every nested view inside **Hội Đoàn**, **Ban Ngành**, **Các Khối**, **Ca Đoàn**, and **Mẫu Đơn** must render inside the shared `NestedSectionLayout` component so breadcrumbs, sidebars, and mobile drawers behave identically across all tabs.

## Verification Checklist
- Run `npm run typecheck` and `npm run build` after UI edits.
- Confirm zero raw custom modal/dropdown/tab implementations exist outside `src/components/ui/`.
