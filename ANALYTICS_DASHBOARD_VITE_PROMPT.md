# Fejlesztési prompt: „Analytics Dashboard" komponens — Vite + React környezethez

Ez a dokumentum egy kész, másolható fejlesztési prompt. Add oda egy AI-eszköznek (vagy fejlesztőnek) egy üres Vite + React projektben, és az eredmény ugyanaz a dashboard lesz, amit az ObsidianUI „Analytics Dashboard" komponense ad — Next.js-függőségek nélkül.

---

## 1. A cél egy mondatban

Építs egy önálló, többoldalas fejlesztői dashboard komponenst React + TypeScript + sima CSS segítségével, amely lebegő ablakként vagy teljes képernyőként is működik, saját szélessége alapján vált reszponzív elrendezésre, és világos + sötét témát is támogat — külső UI-könyvtár nélkül.

## 2. Kiinduló projekt

- **Vite + React + TypeScript** (`npm create vite@latest -- --template react-ts`).
- **Nincs Tailwind, nincs komponenskönyvtár.** Minden stílus egyetlen, kézzel írt CSS-fájlban él.
- Egyetlen opcionális külső csomag: `motion` (Framer Motion utódja) a „slot-machine" számanimációhoz. Ha nem szeretnél függőséget, a `Digits` komponens egyszerűen kiírhatja a végső értéket (a dokumentum később jelzi, mi placeholderelhető).
- Útvonal-álnevek: a Vite-ban állítsd be a `@` aliast a `src` mappára (`vite.config.ts` → `resolve.alias`, `tsconfig.json` → `paths`), vagy használat helyett egyszerűen relatív importokat.

## 3. Fájlstruktúra

```
src/
  analytics-dashboard/
    index.tsx               # AnalyticsDashboard — az app-héj (rail, main, panel, state-gép)
    context.ts              # DashboardContext + useDashboard() + ACCENTS + típusok
    data.ts                 # Adattípusok + analyticsDashboardDemoData (teljes demo adatkészlet)
    pages.tsx               # OverviewPage, RepositoriesPage, ReviewsPage, SettingsPage
    details.tsx             # PrDetails — a jobbról csatlakozó PR-panel + Composer
    ui.tsx                  # Segmented, Sparkline, Switch, StatusPill, Avatar, PrRow, Digits, formatCount
    icons.tsx               # ~22 kézzel rajzolt SVG-ikon (stroke-alapú, currentColor)
    number-animation.tsx    # Slot-machine szám-/szöveganimáció (motion-alapú) — opcionális
    number-animation.css    # A fentihez tartozó stílus
    analytics-dashboard.css # A teljes dashboard-stílus (~2800 sor)
  lib/
    cn.ts                   # className-összefűző segéd (clsx + tailwind-merge, vagy egyszerű join)
public/
  avatars/                  # 3 avatar-kép (atharv.webp, ananya.webp, rahul.webp)
```

## 4. Funkcionális specifikáció

### 4.1 App-héj (`AnalyticsDashboard`)

Három oszlopos rács egy lekerekített „ablakban":

1. **Oldalsáv (rail):** alapból keskeny, csak ikonok (54px); a fejléc panel-gombjára kinyílik (180px). Elemei: márka/logó gomb, 4 navigációs gomb (Overview, Repositories, Code review, Settings), alul a bejelentkezett felhasználó avatarja + név + e-mail. Az aktív elem mögött 36px magas, lekerekített „indicator" csúszik fel-le (`transform: translateY(active * 40px)`). Amíg a rail kompakt, minden gomb CSS-tooltipet (`data-tip` + `::after` pseudo-element) mutat jobbra; kinyitott állapotban a címkék látszanak és a tooltip eltűnik.
2. **Főpanel:** felül egy 44px eszközsáv (panel-váltó gomb, oldal címe swap-animációval, „PR details újra-megnyitás" gomb), alatta görgethető tartalom. Az oldalcímváltásnál a kulcs újrajátszza a belépő animációt.
3. **PR-részletek panel (360px):** asztalon dokkolva, az állapotsávtól összecsukható (`grid-template-columns` átmenettel). 1180px konténer-szélesség alatt abszolút pozicionált, jobbról beúszó „slide-over" lesz háttér-elhomályosítással (scrim). 760px alatt a rail is lebegővé válik a tartalom felett.

**Kulcs viselkedési szabályok:**

- Első betöltés: az ablak 700ms alatt úszik be (opacity + translateY + blur), utána (900ms „booted") az oldalankénti belépő stagger időzítése rövidebbre vált.
- Oldalváltás: minden `.enter` elem újrajátssza a 300ms-os belépést `--i` alapján lépcsőzve (késleltetés = `--enter-base + --i * --enter-step`).
- PR-váltás a panelben: kifutó fázis (150ms, felfelé + blur), majd tartalomcsere, majd beúszó fázis („pre" → „in", dupla `requestAnimationFrame`-fogással).
- Escape: bezárja a nyitott PR-panelt vagy a lebegő oldalsávot, és `preventDefault()`-dal jelzi, hogy egy környező dialógus ne záruljon be. Bezárás után a fókusz a vissza-megnyitó gombra kerül.
- A layout-döntéseket (overlay/compact) a gyökérelem `ResizeObserver`-méréséből számold JS-ben is (1180px / 760px), mert a panelnyitó gombok logikája függ tőlük — a CSS ugyanerre konténer-query-ket használ.
- Az oldalsáv-off state: `inert` attribútum a rejtett panelen, hogy a fókusz ne vándoroljon el.

### 4.2 Oldalak

**Overview.** Fejléc cím + időszak-váltó (Segmented: Today/Week/Month, a felirat alatta swap-animációval cserélődik). Alatta 4 KPI-kártya (ikon, címke, nagy érték slot-machine animációval, jó/rossz delta-pill, SVG sparkline 34px magasan, clip-path reveal-lel). Azután 1.6:1 arányú rács: balra halmozott oszlopdiagram (személyenként színezett szegmensek, szaggatott rácsvonalak felső értékcímkékkel, hover-en kiemel egy oszlopot és halványítja a többit), jobbra közreműködő-ranglista (avatar, commits szám, aránysáv, +/− sor-badgések, százalék). Legalul a `today: true` PR-ek listája (avatar, cím, státusz-pill, Details gomb) „View all" linkkel a Reviews oldalra.

**Repositories.** Keresőmező + rendező Segmented (Recent/Name/Stars). Két oszlopos kártyarács (880px alatt egy): név `org/` előtaggal halványítva, privát/publikus lakat/gömb ikon, csillag-gomb (lenyomáskor „pop" animáció, a szám +1), leírás, 14 napos mini commit-sávok (utolsó sáv accent színű), lábléc: nyelv színpöttyel, nyitott PR-ek, csillagok, frissítve. Üres találatnál üres-állapot kártya „Clear search" gombbal.

**Code review.** Státusz-szűrő Segmented darabszám-pöttyökkel (All/Merged/In review/Open, nyílbillentyűkkel is lépkedhető, radiogroup szerepkörrel). Alatta sorkártyák: státusz-ikon-négyzet, `#szám cím`, meta sor (repo mono betűvel, avatar + szerző, kor, hozzászólásszám), mono diffstat `+add / −del` + 5 zöld/piros pötty a hozzáadás arányában, státusz-pill, Details gomb. Kijelölt sor accent keretet kap. 1000px alatt a diffstat, 760px alatt a pill elrejtőzik, 520px alatt a sor törik több sorba.

**Settings.** Négy kártya egy 760px-max formban: Profil (avatar + név + szerep, display name és e-mail mezők, e-mail formátum-ellenőrzéssel és hibaüzenettel), Notifications (4 kapcsoló: review requests, mentions, merged PRs, weekly digest), Asszisztens (válasz-stílus Segmented: Concise/Balanced/Detailed, diff-csatolás kapcsoló), Appearance (4 akcent-swatch: kék #4c9bff, ibolya #9d8df5, türkiz #2fd0b5, borostyán #f2b54a — azonnal átszínezi a `--accent` változót). Alul sticky, blur-hátterű mentősáv: állapotszöveg („Everything is up to date" / „You have unsaved changes" / „Saving…" / „Saved" pipával), Reset és Save gombok; mentés 700ms „saving" állapot után sikeressé válik, 1,8s után visszaáll.

### 4.3 PR-részletek panel

Fejléc: elrejtő gomb + „PR #n Details" cím. Görgethető törzs: státusz sor színkóddal, 19,5px cím, kulcs-érték lista (Author avatarral, Repository, Opened), két összecsukható szakasz (Problem, Approach — grid-template-rows 0fr→1fr átmenettel, háromszög ikon 90°-ot fordul; a szövegben a backtick-közti rész `<code>` chipként jelenik meg). A kérdezőmező: auto-növő textarea, fájl-csatolás chip (csak számol), modell-chip (forgó ikon hoverre), kerek küldés-gomb, ami üres tartalomnál eltűnik (opacity + scale + blur). Küldés után a beszélgetés üzenet-párokat fűz hozzá; válasz nélkül (`onAsk` nincs megadva) 1,4s „gondolkodás" (shimmer szöveg) után egy összefoglaló válasz: az approach első mondata + repo és szerző. Panel alja felé a szöveg maszkolással fakul el (CSS `mask-image`).

## 5. Adatmodell és API

### 5.1 Típusok

```ts
type AnalyticsPerson = { handle: string; avatar: string; color: string; role: string };
type AnalyticsRange = { id: string; label: string; caption: string };
type AnalyticsKpi = { id: string; label: string; icon: "commit"|"pull"|"merge"|"clock"; value: string; delta: number; lowerIsBetter?: boolean; spark: number[] };
type AnalyticsActivity = { labels: string[]; series: Record<string, number[]>; lines: Record<string, { added: number; removed: number }> };
type AnalyticsRepository = { name: string; description: string; language: string; languageColor: string; visibility: "Private"|"Public"; openPrs: number; stars: number; updated: string; updatedMinutes: number; activity: number[] };
type AnalyticsPrStatus = { kind: "merged"|"review"|"open"; label: string };
type AnalyticsPullRequest = { number: number; title: string; author: string; status: AnalyticsPrStatus; repository: string; opened: string; age: string; today: boolean; additions: number; deletions: number; comments: number; problem: string[]; approach: string[] };
type AnalyticsDashboardData = { people: AnalyticsPerson[]; ranges: AnalyticsRange[]; kpis: Record<string, AnalyticsKpi[]>; activity: Record<string, AnalyticsActivity>; repositories: AnalyticsRepository[]; pullRequests: AnalyticsPullRequest[] };
type AnalyticsDashboardPage = "overview"|"repositories"|"reviews"|"settings";
type AnalyticsDashboardAccent = "blue"|"violet"|"teal"|"amber";
type AnalyticsDashboardUser = { name: string; email: string; avatar: string; role?: string };
type AnswerHandler = (question: string, pr: AnalyticsPullRequest) => string | Promise<string>;
```

### 5.2 Komponens propok (alapértékekkel)

| Prop | Alapérték | Jelentés |
|---|---|---|
| `data` | `analyticsDashboardDemoData` | Emberek, metrikák, aktivitás, repók, PR-ek |
| `brand` | `{ name: "PR Dashboard" }` | Név és opcionális logó az oldalsáv tetején |
| `user` | atharv demo-felhasználó | Oldalsáv alja és a Beállítások oldala |
| `page` / `defaultPage` | kontrollálatlan: `"overview"` | Vezérelt / kezdő oldal |
| `onPageChange` | — | Oldalváltás értesítő |
| `defaultAccent` / `onAccentChange` | `"blue"` | Kezdő és változás-értesítő akcentszín |
| `assistantName` | `"Claude"` | Asszisztens neve a panelen |
| `onAsk` | — | Kérdés-válasz kezelő; nélküle beépített összefoglaló |
| `background` | — | Sima szín az ablak mögé (CSS-változó felülírás) |
| `variant` | `"floating"` | `"floating"` = lekerekített ablak; `"fill"` = keret nélkül tölti ki a szülőt (dialógusokba, /dashboard útvonalra) |
| `className`, `style` | — | Általános kiterjesztés |

### 5.3 Kontextus

A belső oldalak `useDashboard()`-on keresztül érnek mindent: `data`, `person(handle)`, `user`, `assistantName`, `answer`, `uid` (egyedi id-prefix), `selected` (kiválasztott PR száma), `openPr(n)`, `navigate(page)`, `accent`, `setAccent`.

### 5.4 Demo adatkészlet

Az eredetivel megegyező tartalom: 3 személy (atharv narancs #f08a3c, ananya ibolya #9d8df5, rahul zöld #2fd06f), 3 időszak (Today/Week/Month feliratokkal és 4-4 KPI-val, 5 pontos aktivitás-sorozatokkal), 5 repó (branch/cli, web/app, payments/core, infra/build, docs/site) és 8 pull request (101–108, vegyes merged/review/open státusszal, ma jelöléssel, realisztikus problem/approach szövegekkel, backtick-kód részekkel). Ez a `data.ts`-be kerüljön változatlanul.

## 6. Stílus — áttelepítési szabályok

- **Egy CSS-fájl**, minden szabály a `.obsidian-analytics-dashboard` gyökérosztályhoz képest van képzve, így nem ütközik a host-alkalmazással. Semmilyen Tailwind- vagy CSS-modul-norma nem kell — a `number-animation`-hoz használhatsz külön kis CSS-modult.
- **Konténer-query-k, nem média-query-k:** a gyökér `container: analytics-dashboard / inline-size` (a tartalom továbbá `container: page / inline-size`). Töréspontok: 1180px (panel slide-overre vált + scrim), 1000/880/960px (kis raffinolások), 760px (lebegő rail, teljes szélesség, radius 0), 520px (sűrűbb padding, elrejtések). Ez Vite alatt is változatlanul működik, mert a komponens SAJÁT szélességét méri, nem az ablakét.
- **Design tokenek a gyökéren:** mozgás (`--duration-quick: 150ms`, `--duration-fast: 250ms`, `--ease-smooth-out: cubic-bezier(0.22,1,0.36,1)`, `--ease-ui`, `--digit-ease` stb.), festék (`--ad-ink: 24 24 27` RGB-hármas, minden szöveg/keret/háttér ennek különböző alfa-fokozatain keletkezik), adatszínek (merged zöld, review borostyán, open kék, add/del piros-zöld páros), layout (`--rail-step: 40px`, `--rail-w-compact: 54px`, `--rail-w-open: 180px`, `--details-w: 360px`).
- **Sötét mód:** a `.dark` ősosztályra (vagy a gyökér saját `.dark` osztályára) vált: fehér tint, sötét felületek, erősebb árnyék-alfa. A gyökér `color-scheme: light`-ból indul.
- **Betűtípusok:** Inter (`--font-inter`) és JetBrains Mono (`--font-jetbrains-mono`) változóval; ha nincs betöltve, rendszerbetűre esik vissza — Vite-projektben töltsd be a Google Fontsról vagy helyi fájlból, vagy hagyd a fallbacket.
- **Ikonok:** minden ikon inline SVG, `currentColor`-es stroke, `size` és `strokeWidth` propokkal. Kell: Home, Layers, Code, Settings, Panel (oldal-gomb, `side` és `open` propokkal), Commit, PullRequest, Merge, Draft, Clock, Search, Star, Check, ArrowUp, ArrowRight, Message, Lock, Globe, Trend (down variánssal), Triangle, Image, Claude-csillag.
- **`prefers-reduced-motion: reduce`:** minden dekoratív animáció (ablak-beúszás, stagger, oszlopnövekedés, spark-reveal, csillag-pop, panel-csere transzformációk) kikapcsol vagy egyszerű fade-re válik; a számpörgetés azonnal a végső értéket mutatja.

## 7. Akcesszibilitás

- Az oldalnavigáció `<nav aria-label="Primary">`, gombjai `aria-current="page"`-cel; minden ikon-gomb kap beszédes `aria-label`t.
- Tooltip-szöveg csak `data-tip`/CSS, nem kerül a névbe — a képernyőolvasó a gomb saját címkéjét kapja.
- A Segmented `role="radiogroup"` + `role="radio"` + `aria-checked`, és nyilakkal is vezérelhető; a Switch `role="switch"` és külső címkékre hivatkozik (`aria-labelledby`/`describedby`).
- A rejtett panel `inert`; a bezárás fókuszt ad vissza; az Escape lekezelve van; a beszélgetés `aria-live="polite"`; a dekoratív SVG-k `aria-hidden`.
- Kék fókuszjelzés: `:focus-visible { outline: 2px solid color-mix(in oklab, var(--accent) 70%, rgb(var(--ad-ink))) }`.

## 8. Next.js → Vite eltérések (ellenőrzőlista)

1. **Törd az összes `"use client"` sort** — Vite-ban minden kliensoldali.
2. `@/lib/utils` és `@/components/...` importok → relatív vagy beállított `@` alias.
3. A gomb-ikonok lucide-react helyett **a saját `icons.tsx`-ből** jönnek — azt is vezesd át (egyszerű SVG-k).
4. Az avatar-URL-ek (`https://www.obsidianui.dev/...`) helyett másold a képeket a `public/avatars/` mappába és hivatkozz őket relatívan (`/avatars/atharv.webp`), vagy tartsd meg a távoli URL-eket.
5. A `Digits`/`NumberAnimation` a `motion` csomagot használja: `npm i motion`. Ha nem szeretnél függőséget, a `NumberAnimation` helyett egy 30 soros helyettesítő is elég, ami a `value`-t simán írja ki — a dashboard többi része ettől függetlenül működik.
6. A `field-sizing: content` CSS-többek között a textarea auto-növekedését adja; ahol ez még nem támogatott, egy 2 soros auto-resize effektre nincs feltétlenül szükség (max-height korlátoz).
7. Futtatás: `npm run dev` (Vite), és a CSS-t importálni kell a komponens tetején (`import "./analytics-dashboard.css"`).

## 9. Használati minta

```tsx
import { AnalyticsDashboard } from "./analytics-dashboard";

// Lebegő ablak előnézethez / marketing-oldalhoz:
<AnalyticsDashboard />                       // teljes demo adatokkal, 100%-os szülőmagasságban

// Alkalmazás-útvonalként, keret nélkül:
<AnalyticsDashboard variant="fill" defaultAccent="teal" assistantName="GPT" />

// Saját adatokkal és AI-válaszkezelővel:
<AnalyticsDashboard
  data={myData}
  user={{ name: "kati", email: "kati@example.com", avatar: "/avatars/kati.webp" }}
  onAsk={async (q, pr) => askMyLlm(q, pr)}
/>
```

A komponens mindig a szülő 100% szélességét és magasságát tölti ki (`width/height: 100%`), tehát add neki méretet a szülőből.

## 10. Kész-meghatározás (ellenőrzőlista)

- [ ] Mind a 4 oldal működik, oldalváltáskor a belépő stagger újrajáttszódik
- [ ] A PR-panel asztalon dokkolt + összecsukható; 1180px alatt slide-over scrimmel; a Details gombok minden listában megnyitják a helyes PR-t kifutó-beúszó cserével
- [ ] Az oldalsáv kompakt/kinyitott/lebegő állapotai mind működnek, tooltippel kompakt állapotban
- [ ] Escape bezárja a nyitott panelt, a fókusz visszakerül, és nem zár be környező dialógust
- [ ] A Settings akcent-váltása azonnal átszínezi a teljes dashboardot
- [ ] Sötét mód a `.dark` ősosztályra vált és helyes
- [ ] A töréspontok a konténer szélességéhez igazodnak: a komponens egy félig széles oldalsávban is helyesen kompaktol
- [ ] `prefers-reduced-motion` esetén nincs dekoratív mozgás
- [ ] Nincs külső UI-könyvtár; egyedüli opcionális csomag a `motion`
- [ ] TypeScript: nincs implicit `any`, minden prop típusos; a projekt buildele hibátlanul (`npm run build`)
