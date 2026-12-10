---
name: parish-mobile-responsive
description: >-
  Governs iPhone (iOS Safari) and Android (Chrome/PWA) responsiveness, safe-area
  handling, touch target sizing, and mobile navigation patterns across the parish SPA.
  Use when designing layouts, headers, drawers, tables, or forms.
---

# Parish Mobile Responsive Skill (iPhone & Android)

## Layout & Touch Rules
1. **No Horizontal Overflow:** Every page and nested tab must render cleanly at `360px` (Android) and `375px` / `390px` (iPhone) with `overflow-x: hidden` never masking clipped text.
2. **44px+ Touch Targets:** All clickable controls (`Button`, `NavLink`, `ToggleGroupItem`, `PaginationLink`, `AccordionTrigger`) must meet `min-h-11` (`44px`) on mobile viewports.
3. **iPhone Safe Areas:**
   - Use `env(safe-area-inset-top)` on sticky top navigation if needed and `pb-[calc(0.5rem+env(safe-area-inset-bottom))]` on mobile bottom navigation bars and `Sheet` footers.
   - Keep `<input>`, `<textarea>`, and `<select>` at `text-base` (`16px`) on mobile (`md:text-sm`) so iOS Safari never auto-zooms on focus.
4. **Mobile Navigation Pattern:**
   - Desktop (`lg+`): Full `NavigationMenu` with dropdowns + left/right 3-column parish grid.
   - Mobile (`< lg`): Sticky compact header + `Sheet` slide-out navigation drawer (using `Accordion` for nested Hội Đoàn / Ban Ngành / Khối / Ca Đoàn / Mẫu Đơn) + fixed bottom quick-nav bar (`Home`, `Mass`, `Ministries`, `Give`, `More`).
5. **Tables & Long Lists on Mobile:** Wrap `Table` components cleanly or pair them with responsive card stacks (`sm:hidden` card view + `hidden sm:block` table) so Mass schedules and contribution lists never squash columns on iPhone.
