# Giáo Xứ Thánh Tâm Chúa Giêsu — Sacred Heart of Jesus Christ Parish SPA

Bilingual (**Vietnamese / English**) Single Page Application for **Sacred Heart of Jesus Christ Parish (Carrollton, TX — Diocese of Dallas)**, optimized for **Web, iPhone (iOS Safari), and Android (Chrome)**.

## Stack & Libraries
- **React 19 + Vite 8 + TypeScript 7** (`react`, `react-dom`, `vite`)
- **Tailwind CSS v4** (`@tailwindcss/vite`) with Sacred Heart brand tokens (`#36384C` modern charcoal, `#2A2C3D` deep slate nav, `#B59867` champagne gold, `#F1EFEA` warm alabaster, `#6E8366` dusty sage, plus deep midnight-charcoal dark mode)
- **`shadcn/ui` (`base-nova` / `@base-ui/react`)** — 22 prebuilt UI primitives in `src/components/ui/` (`Button`, `NavigationMenu`, `Sheet`, `Accordion`, `Card`, `Tabs`, `Table`, `Pagination`, `Dialog`, `Command`, `Breadcrumb`, `Select`, `ToggleGroup`, `Input`, `Textarea`, `Badge`, `Separator`, `ScrollArea`)
- **Routing:** `react-router-dom` v7 with nested routes for every parish tab
- **Bilingual i18n:** `i18next` + `react-i18next` (`src/i18n/locales/vi.json`, `src/i18n/locales/en.json`) with instant persistent `VI | EN` toggle (`localStorage`)
- **Icons:** `lucide-react`

## AI Skills & UI Alignment Governance
Workspace rules and skills enforce consistent library usage, brand alignment, bilingual parity, and mobile ergonomics:
- `AGENTS.md` — Project-wide rules
- `DESIGN.md` — Sacred Heart brand palette, typography, and component map
- `.agents/skills/parish-ui-governance/SKILL.md` — Enforces `shadcn/ui` primitives & semantic tokens
- `.agents/skills/parish-i18n-bilingual/SKILL.md` — Enforces English/Vietnamese parity (`t()` + `LocalizedText`)
- `.agents/skills/parish-mobile-responsive/SKILL.md` — Enforces iPhone & Android safe areas, 44px+ touch targets, and mobile drawers

## Views & Nested Routes (Phase 1)
- `/` — Homepage (Daily Readings, Mass & Sacrament Schedule, Parish Office, Announcements, Paginated Bulletins, News, Contributions, Campaigns & Donate)
- `/hoi-doan/:slug?` — 5 Parish Associations (*Đoàn Liên Minh Thánh Tâm*, *Hội Các Bà Mẹ Công Giáo*, *PT Cursillo*, *Hội Legio Mariae*, *Hội Lòng Chúa Thương Xót*)
- `/ban-nganh/:slug?` — All 20 Parish Ministries (*Ban Âm Thanh và Ánh Sáng* through *Nhóm Thánh Giuse Thợ*)
- `/parish-council/:slug?` — Parish Council boards (*BBO*, *CCC*, *Hội Đồng Mục Vụ*, *Hội Đồng Tài Chánh*, *Hội Đồng Thường Vụ*)
- `/cac-khoi/:slug?` — Parish Divisions (*Khối Phụng Vụ*, *Khối Giáo Dục*, *Đoàn Thanh Niên*, *Khối Hành Đạo & Bác Ái*)
- `/ca-doan/:slug?` — 5 Parish Choirs
- `/mau-don/:slug?` — Parish Forms (*Đơn Gia Nhập Giáo Xứ*, *Hôn Phối*, *Ân Nhân*, *Liên Minh Thánh Tâm*, *Change of Address*)
- `/chuong-trinh/:slug?` & `/donate` — Online Giving & 9 Stewardship/Venue/School Campaigns
- `/lien-lac` — Parish Office Directory, Hours, Directions & Contact Form
- `/sign-in` — Phase 2 Member & Admin Portal placeholder

## Commands
```bash
npm install
npm run dev
npm run typecheck
npm run build
```
