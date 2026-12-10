# DESIGN.md — Sacred Heart of Jesus Christ Parish (Giáo Xứ Thánh Tâm Chúa Giêsu)

## Brand Identity & Palette (Washed-Out Earth Tones — Light & Dark Modes)
| Role | Light Mode | Dark Mode | Semantic Token | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Washed Terracotta-Umber (Primary)** | `#734842` / `#59413D` | `#CFA198` / `#2B2220` | `--primary` / `--parish-header-*` | Masthead, section headers, primary buttons, active nav indicators |
| **Deep Umber / Warm Basalt** | `#453330` | `#1E1816` | `--parish-nav-bg` | Navigation bar, footer base |
| **Weathered Ochre Gold** | `#B09464` / `#E2CFA8` | `#8C7752` / `#D8C49E` | `--parish-gold` / `--parish-gold-light` | Liturgical border accents, masthead typography, active sidebar stripe |
| **Washed Sand / Warm Peat** | `#EFEAE0` | `#292421` | `--parish-ivory` | Scripture banner, contact panels, highlight surfaces |
| **Dusty Sage** | `#586C5B` | `#7E9481` | `--parish-sage` | Subtle secondary accent echoing the Vietnam emblem in the parish seal |
| **Travertine / Charcoal Basalt** | `#F6F4EF` | `#1B1917` | `--background` | Main SPA canvas |
| **Plaster / Smoked Clay Card** | `#FCFBF8` | `#24211E` | `--card` | Content cards, directory panels, nested sub-page containers |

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
