# Analytics Dashboard — Vite + React változat

Az ObsidianUI `analytics-dashboard` komponens önálló, Next.js-mentes másolata.
Minden fájl here-document módon átemelt, a viselkedés változatlan.

## Beillesztés egy Vite + React + TypeScript projektbe

1. Másold a mappa tartalmát a projekted `src/analytics-dashboard/` mappájába
   (a `DemoApp.tsx` és ezt a README-t nem kötelező átmásolni).

2. Telepítsd az egyetlen külső csomagot a slot-machine számanimációhoz:

   ```bash
   npm i motion
   ```

3. Használat (a komponens a szülő 100% szélességét és magasságát tölti ki):

   ```tsx
   import { AnalyticsDashboard } from "./analytics-dashboard/AnalyticsDashboard";

   <div style={{ width: "100vw", height: "100vh" }}>
     <AnalyticsDashboard />
   </div>
   ```

## Miben tér el az eredetitől

- Az összes `"use client"` direktíva törölve (Vite-ban minden kliensoldali).
- Az `@/lib/utils` helyett egy lokális, függőségmentes `cn.ts` klassznevesítő.
- Az `@/components/analytics-dashboard/*` importok relatívak.
- A Next.js eslint-komment eltávolítva az `<img>` elől.
- Az avatar-URL-ek továbbra is távoliak; ha lokálisat szeretnél, tedd a
  képeket a Vite `public/` mappájába és írd át a `data.ts` és a
  `DEFAULT_USER` URL-jeit (pl. `/avatars/atharv.webp`).

## Működéshez szükséges csomagok

- `react`, `react-dom` (18+)
- `motion` — csak a `number-animation.tsx` használja; ha nem akarsz
  függőséget, cseréld a `NumberAnimation`-t egyszerű szövegkiírásra.

## Sötét mód

A dashboard a `dark` osztályt egy tetszőleges ősén keresi:
add a `.dark` osztályt a `<html>` vagy egy burkoló elemnek.

## Betűtípusok

A stílus az `Inter` és a `JetBrains Mono` betűtípusokat keresi
(`--font-inter` / `--font-jetbrains-mono` CSS-változókon). Nélkülük
rendszerbetűtípusra esik vissza — tökéletesen használható így is.
