# STAN-BARILGA — Construction Industry Platform

## Overview
barilga.mgl.mn — Mongolia's construction industry information platform.
Bilingual (Mongolian/English) with news, research, development, reports, and industry directory.

## Architecture
- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **i18n:** Custom hook with MN/EN JSON translations
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Container Port:** 3001

## Pages
- `/` — Landing page (Hero, Stats, Sections, News preview)
- `/medee` — News (Мэдээ) with category filters
- `/sudalgaa` — Research (Судалгаа) with PDF downloads
- `/hogzhil` — Development (Хөгжил) — BIM, Green Building, Smart City
- `/tailan` — Reports (Тайлан) with statistics dashboard
- `/hen-n-hen-be` — Who's Who (Хэн нь хэн бэ?) — Companies, Leaders, Associations

## Key Commands
- `npm run dev` — Start dev server (port 3001)
- `npm run build` — Production build
- `npm start` — Start production server

## Theme
- Navy: #1B2A4A
- Gold: #C5A55A
- Languages: mn (Mongolian), en (English)

## Deployment
- Docker container `stan-barilga` on port 3001
- Nginx proxy at `barilga.mgl.mn` → `stan-barilga:3001`
- Wildcard SSL cert shared with *.mgl.mn
