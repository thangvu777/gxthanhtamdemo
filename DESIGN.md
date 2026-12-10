# DESIGN.md — Sacred Heart of Jesus Christ Parish (Giáo Xứ Thánh Tâm Chúa Giêsu)

## Brand Identity & Palette (Distinctive Vietnamese Catholic Sacred Heart Aesthetic)
| Role | Hex / Value | Semantic Token | Usage |
| :--- | :--- | :--- | :--- |
| **Sacred Heart Crimson (Primary)** | `#6E1423` | `--primary` / `--parish-crimson` | Masthead, section headers, primary buttons, active nav indicators |
| **Deep Sanctuary Burgundy** | `#490D17` | `--parish-burgundy` | Navigation bar, deep header gradient, footer |
| **Antique Sanctuary Gold** | `#C8962E` | `--parish-gold` | Liturgical border accents, Vietnamese/English masthead highlights, active sidebar stripe |
| **Warm Liturgical Parchment** | `#F8F3E8` | `--parish-ivory` | Scripture banner, contact boxes, highlight surfaces |
| **Liturgical Olive** | `#2E5A44` | `--parish-olive` | Subtle accent harmonious with the Vietnam emblem in the parish seal |
| **Limestone Canvas** | `#FBF8F2` | `--background` | Main SPA background |
| **Elevated Card** | `#FFFFFF` | `--card` | Content cards, directory panels, nested sub-page containers |

## Typography
- **Vietnamese & English UI Body:** `Be Vietnam Pro` (400–800) — full crisp Vietnamese diacritic rendering.
- **Scripture & Editorial Headings:** `Playfair Display` (600–700, italic for Gospel quotes).

## Layout & Spacing Governance
- **Container:** `max-w-7xl mx-auto px-3 sm:px-6`
- **Desktop Homepage Grid:** 12-column responsive grid (`lg:grid-cols-12`):
  - Left column (`lg:col-span-3`): Daily Gospel (`Tin Mừng Hôm Nay`), Mass & Sacraments Schedule, Parish Office, Parish Council, Các Khối, Ca Đoàn, Mẫu Đơn/Forms.
  - Center column (`lg:col-span-6`): Announcements (`Thông Báo`), Parish Bulletins, Parish & Church News, Contribution Lists, Marriage Guidelines, Divine Mercy.
  - Right column (`lg:col-span-3`): Online Giving (`Donate Online`), Campaigns & Programs.
- **Mobile (`< 1024px`, iPhone & Android):**
  - Single-column stack ordered by parishioner priority.
  - Responsive `Sheet` drawer (`Accordion` menus) + bottom quick-access bar respecting `env(safe-area-inset-bottom)`.

## Component Mapping (Strict `shadcn/ui` Alignment)
- **Top Navigation & Mega-Menus:** `NavigationMenu` (desktop) + `Sheet` + `Accordion` (mobile drawer)
- **Nested Tab Sidebars:** `Card` + `Button` + `Breadcrumb` + `Select` (mobile)
- **Language Toggle (`VI` / `EN`):** `ToggleGroup`
- **Announcements / News / Campaigns:** `Card` + `Badge` + `Pagination` + `Tabs`
- **Mass Schedule:** `Table` + `Badge`
- **Global Search:** `CommandDialog`
