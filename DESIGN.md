# DESIGN.md — Sacred Heart of Jesus Christ Parish (Giáo Xứ Thánh Tâm Chúa Giêsu)

## Brand Identity & Palette
| Role | Hex / Value | Semantic Token | Usage |
| :--- | :--- | :--- | :--- |
| **Parish Cerulean (Primary)** | `#2E6089` | `--primary` | Top banner, navbar, section headers, primary buttons, active nav indicators |
| **Deep Sanctuary Navy** | `#1E4363` | `--sidebar-primary` | Hover states, deep masthead gradient, footer |
| **Sacred Gold (Highlight)** | `#F5C400` | `--parish-gold` | Vietnamese parish title, Diocese subtitle, active callout badges |
| **Liturgical Ivory (Surface Accent)** | `#FDF8EC` | `--parish-ivory` | Daily scripture banner, Mass schedule highlights, soft notice cards |
| **Crimson Sacred Heart** | `#B91C1C` | `--parish-crimson` | Scripture quote text, urgent liturgical alerts, Sacred Heart emblem accent |
| **Clean Canvas** | `#F6F8FB` | `--background` | Main SPA background |
| **Elevated Card** | `#FFFFFF` | `--card` | Content cards, directory panels, nested sub-page containers |

## Typography
- **Vietnamese Masthead & UI Body:** `Be Vietnam Pro` (400–800) — full crisp Vietnamese diacritic rendering.
- **English Parish Crest Title ("Sacred Heart"):** `UnifrakturMaguntia` — honors the classic Blackletter crest in the original parish banner.
- **Scripture & Editorial Headings:** `Playfair Display` (600–700, italic for Gospel quotes).

## Layout & Spacing Governance
- **Container:** `max-w-7xl mx-auto px-3 sm:px-6`
- **Desktop Homepage Grid:** 12-column responsive grid (`lg:grid-cols-12`):
  - Left column (`lg:col-span-3`): Daily Gospel (`Tin Mừng Hôm Nay`), Mass Schedule, Parish Office, Parish Council, Các Khối, Ca Đoàn, Mẫu Đơn/Forms.
  - Center column (`lg:col-span-6`): Announcements (`Thông Báo`), Parish Bulletins, Parish & Church News, Contribution Lists, Marriage Guidelines, Divine Mercy.
  - Right column (`lg:col-span-3`): Online Giving (`Donate Online`), Campaigns (Building Completion, Candle of Love, Church Brick, Family Pledge, Reserved Parking, Celebration Venue, School).
- **Mobile (`< 1024px`, iPhone & Android):**
  - Single-column stack ordered by parishioner priority (Quick Actions / Mass Times -> Announcements -> Daily Gospel -> Campaigns -> Ministries/Forms).
  - Sticky mobile top bar with Parish emblem, instant `EN | VI` switcher, Search trigger, and `Sheet` navigation drawer.
  - Bottom quick-access bar on mobile (`Home`, `Mass`, `Ministries`, `Give`, `Contact`) respecting `env(safe-area-inset-bottom)`.

## Component Mapping (Strict `shadcn/ui` Alignment)
- **Top Navigation & Mega-Menus:** `NavigationMenu` (desktop) + `Sheet` + `Accordion` (mobile drawer)
- **Nested Tab Sidebars:** `Card` + `Button` (`variant="ghost"` / `variant="secondary"`) + `Breadcrumb`
- **Language Toggle (`EN` / `VI`):** `ToggleGroup` (`type="single"`)
- **Announcements / News / Campaigns:** `Card` + `Badge` + `Pagination` + `Dialog` (detail preview)
- **Mass Schedule & Contributions:** `Table` + `Tabs` + `Accordion`
- **Global Search:** `Command` (`CommandDialog`)
- **Contact / Forms / Sign In:** `Input`, `Textarea`, `Select`, `Button`, `Card`
