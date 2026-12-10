---
name: parish-i18n-bilingual
description: >-
  Enforces strict single-language rendering per active toggle (English-only OR
  Vietnamese-only, never both simultaneously) across all parish views, nested
  pages, masthead, navigation menus, schedules, and data records using react-i18next.
---

# Parish Bilingual (EN / VI) Skill

## Rules
1. **Strictly One Active Language at a Time:**
   - When toggled to **English (`en`)**, every visible label, masthead title, schedule, association name, and ministry name must render in **English only** (no Vietnamese text or parenthetical Vietnamese translations).
   - When toggled to **Vietnamese (`vi`)**, every visible label, masthead title, schedule, association name, and ministry name must render in **Vietnamese only** (no English subtitles or parenthetical English translations).
2. **UI Chrome Strings:** Store all shared navigation, buttons, section titles, and footer text in `src/i18n/locales/vi.json` and `src/i18n/locales/en.json` and access via `const { t } = useTranslation()`.
3. **Structured Parish Data:** All records in `src/data/` must use `LocalizedText` (`{ vi: string; en: string }`) with clean single-language values per key and render via `pickLang(text, i18n.language)`.
4. **HTML `<title>` and `<html lang>` Sync:** Updating language must update `document.documentElement.lang` (`"vi"` or `"en"`) and persist selection in `localStorage` (`"gxtt-lang"`).

## Verification Checklist
- Verify every key in `vi.json` exists in `en.json` and vice versa.
- Toggle `VI <-> EN` on Home, Hội Đoàn / Associations, Ban Ngành / Ministries, Campaigns, and Contact to verify zero mixed-language strings appear.
