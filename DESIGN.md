# DESIGN.md — Sacred Heart of Jesus Christ Parish (Giáo Xứ Thánh Tâm Chúa Giêsu)

## Brand Identity & Palette (Modern Slate Charcoal & Soft Warm Alabaster — Light & Dark Modes)
| Role | Light Mode | Dark Mode | Semantic Token | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Modern Slate Charcoal (Primary)** | `#36384C` | `#B8BDD8` / `#222432` | `--primary` / `--parish-header-*` | Masthead, section headers, primary buttons, active nav indicators |
| **Deep Slate / Midnight Charcoal** | `#2A2C3D` | `#191B26` | `--parish-nav-bg` | Navigation bar, footer base |
| **Champagne / Antique Gold** | `#B59867` / `#E4D3B3` | `#96805A` / `#DECBA6` | `--parish-gold` / `--parish-gold-light` | Liturgical border accents, masthead typography, active sidebar stripe |
| **Warm Alabaster / Deep Slate** | `#F1EFEA` | `#252736` | `--parish-ivory` | Scripture banner, contact panels, highlight surfaces |
| **Dusty Sage** | `#6E8366` | `#82997B` | `--parish-sage` | Subtle secondary accent echoing the Vietnam emblem in the parish seal |
| **Soft Warm Alabaster / Midnight Canvas** | `oklch(0.968 0.004 85)` | `oklch(0.205 0.018 275)` | `--background` | Main SPA canvas |
| **Warm White / Elevated Slate Card** | `oklch(0.99 0.003 85)` | `oklch(0.245 0.022 275)` | `--card` | Content cards, directory panels, nested sub-page containers |

## Typography
- **Vietnamese & English UI Body:** `Be Vietnam Pro` (400–800) — full crisp Vietnamese diacritic rendering.
- **Scripture & Editorial Headings:** `Playfair Display` (600–700, italic for Gospel quotes).

## Layout & Spacing Governance
- **Container:** `max-w-7xl mx-auto px-3 sm:px-6`
- **Desktop Homepage Grid:** 12-column responsive grid (`lg:grid-cols-12`):
  - Left column (`lg:col-span-3`): Daily Gospel (`Tin Mừng Hôm Nay`), Mass & Sacraments Schedule, Parish Office, Parish Council, Các Khối, Ca Đoàn, Mẫu Đơn/Forms.
  - Center column (`lg:col-span-6`): Announcements (`Thông Báo`), Parish Bulletins, Parish & Church News, Contribution Lists, Marriage Guidelines, Divine Mercy.
  - Right column (`lg:col-span-3`): Dual PayPal Donate Online cards (Giving Fund + Capital Campaign) & Parish Programs.
- **Mobile (`< 1024px`, iPhone & Android):**
  - Single-column stack ordered by parishioner priority.
  - Responsive `Sheet` drawer (`Accordion` menus) + bottom quick-access bar respecting `env(safe-area-inset-bottom)`.
