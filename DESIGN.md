# Healthcare — Clinical readiness surface

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Healthcare และใช้ visual world เฉพาะของ vertical นี้: quiet white / teal / coral signal

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Page structure

หน้าแรกเป็น **patient chart** (ไม่ใช่โครงหน้าเดียวกับอีก 11 vertical): แถบ chart band → hero → แท็บ chart ซ้อนกันคั่นด้วยเส้นชีพจร → กล่อง review boundary

- **Chart band** (บนสุด): ช่อง `CHART 10` + สำหรับใคร (buyer) / เริ่มจาก (offer) / สถานะ (readiness label) เป็น field ของ chart (`<dl>`)
- **Hero**: promise (h1), thesis, CTA, ป้ายยังไม่เปิดรับงาน + fit, ลิงก์ service page; artifact ชีพจรอยู่ในกรอบ vitals ด้านขวา
- **TAB 01** โจทย์ (problem) · **TAB 02** offer + offerDetail พร้อมช่อง chart: scope เป็นรายการ order `02.1–02.4`, asset, fit · **TAB 03** ขั้นตอนทำงาน (FlowDiagram)
- เส้นชีพจร (SVG, `aria-hidden`) คั่นระหว่างแท็บ
- **Readiness** เป็นกล่องเส้นประ `REVIEW BOUNDARY`: หัวข้อ + ข้อความไม่มีแบบฟอร์ม และการ์ด readiness พร้อมลิงก์ portfolio
- Footer แบบท้าย chart; CSS อยู่ใต้ `.chart-page` ใน `app/globals.css` หน้า service ไม่เปลี่ยน

## Signature artifact

A readiness map for regulated work — never a clinical service or health-data intake.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ locked / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#f3f8f6` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#dceee8` | panel (`--panel`) |
| `--color-fg` | `#173e3d` | ตัวอักษรหลัก (`--ink`) 10.91:1 บนพื้นหลัง |
| `--color-fg-muted` | `#4f6d6b` | ตัวอักษรรอง (`--muted`) 5.24:1 บนพื้นหลัง, 4.67:1 บน panel |
| `--color-accent` | `#e66b5b` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#173e3d` | ตัวอักษรบนพื้นสีเน้น 3.69:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#b5d1cb` | เส้น (`--line`) |
| `--color-focus` | `#173e3d` | focus ring ใช้ `--ink` ตาม ux-floor.css, 10.91:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี

## Identity (รอบ 2, 2026-12-11)

ไฟล์ `app/identity.css` (โหลดท้ายสุด) และ `components/identity.tsx`

- โลโก้: chart cross — กากบาทสีเขียวหัวเป็ดมีเส้นชีพจรสีปะการังพาดผ่าน (SVG)
- เมนู: แท็บแฟ้มวอร์ดยื่นขึ้นจากเส้นหนาใต้ header; ปุ่มหลัก: pill สีเขียวหัวเป็ดมีจุดชีพจรปะการัง
- แท็บเนื้อหาเป็นกระดาษกราฟแผ่นชาร์ต มีเส้นขอบซ้ายสีแดงแบบกระดาษบันทึก มุมเหลี่ยมขึ้น (เลิกการ์ดขาวมุมมนแบบแม่แบบ)
- หัวข้อ section: h2 ขึ้นต้นด้วยเส้นชีพจรสีปะการังสั้น ๆ, ฟอนต์หัวข้อคงเดิม (serif)
- หน้า service ยังใช้โลโก้ตัวเลขเดิม (identity นี้ใช้กับหน้าแรกเท่านั้น)
- ภาพหลัก: คลิปบอร์ดชาร์ต — เส้นชีพจรบนกระดาษกราฟ, scope เป็นรายการติ๊ก, กรอบเส้นประ REVIEW BOUNDARY มีโล่ติ๊ก; ไม่มีค่าการวัดหรือข้อมูลผู้ป่วย (`aria-hidden`) จอแคบซ่อนตัวอักษรใน SVG
- สีปะการังใช้เป็นเส้น/รูปเท่านั้น ตัวอักษรปะการังใช้ `#b3402f` (5.3:1)
