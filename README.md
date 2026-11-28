# Bitwise Ventures Group website

Next.js 14 (App Router), Tailwind CSS and Framer Motion. Live at
[bitwiseventuresgroup.org](https://www.bitwiseventuresgroup.org).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint && npm run typecheck
```

## Companies and brand rules

| Company | Sells | Web | Email |
| --- | --- | --- | --- |
| Bitwise School | Tech training and courses | bitwiseschool.com, /school | school@ (planned) |
| Bitwise Media & Marketing Services | Social media, ads, branding | /media | media@ (planned) |
| Bitwise Software Solutions and AI Consultancy Services | Apps, websites, custom software, consulting | /software | software@ (planned) |
| Bitwise Data Analysis and Business Support Services | Dashboards, reports, back-office | /analysis | analysis@ (planned) |

- Paths are on bitwiseventuresgroup.org. Until the planned mailboxes exist, every
  company uses **bitwiseventuresgroup@gmail.com**; mail links put the company name
  in the subject so the shared inbox can be sorted.
- **All four companies look the same on the site**: same card, same intro
  pattern, no featured company. Media, Software and Data share this site and one
  inbox for now; Bitwise School also has bitwiseschool.com.
- Every company's site, card and letterhead says **"A Bitwise Ventures Group
  company"** beside the one master Bitwise logo. In code that is `UnitLockup`
  (`components/brand/BitwiseLogo.tsx`); never draw a per-company logo.

Company data (names, services, paths, email) lives in `lib/data.ts`. Company
colours live in `lib/unitTheme.ts`. Each company page is generated from
`app/[unit]/page.tsx`.
