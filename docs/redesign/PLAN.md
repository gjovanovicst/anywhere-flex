# AnywhereFlex — plan redizajna sajta i kompletiranja dokumentacije

**Status:** odobren i implementiran; Migration stranica uklonjena  
**Datum:** 7. decembar 2026.  
**Obim:** javni docs/showcase sajt. API i klase biblioteke ostaju kompatibilni.  
**Cilj:** savremen, brz i kompletan sajt na kome svaka stavka navigacije radi, sa 67 stranica i jasnim putem do objave.  
**Implementacija:** Astro sajt je izgrađen u [`site/`](../../site/); 66 dokumentacionih stranica + home, build i `check-docs` provere prolaze. Trenutni snimci: [home](screenshots/home.png) i [docs](screenshots/docs.png). Detalji su u [IMPLEMENTATION.md](IMPLEMENTATION.md).

> **Scope izmena:** Migration stranica je uklonjena, a sve reference na starije/konkurentske brendove iz javnog sajta su uklonjene. Plan ispod zadržava prvobitni audit kao istorijski zapis; konačno stanje je 67 stranica (64 utility + 2 guide + home).

---

## 0. Rezime za odluku

Sajt danas nije kompletan proizvod, već radna verzija dokumentacije:

- **18 od 66 vidljivih dokumentacionih stranica postoji** (27%).
- **48 stranica iz navigacije vodi u 404**, a **14 kategorija** vodi na nepostojeći `stari kategorijski URL`. Ukupno **62 mrtva odredišta**.
- **Nema početne stranice.** Poseta `/` automatski preusmerava na Setup.
- **Javni deploy na fork domenu je trenutno bez CSS-a i JS-a** jer `index.html` traži `/styles/...` i `/js/...`, a fajlovi su na `/anywhere-flex/...`.
- Install uputstvo je netačno: šalje na nepostojeći paket `anywhere-flex` i verziju `1.0.0`, umesto `@anywhere-ui/flex@1.0.2`.
- Nema pretrage, nema dark moda, nema meta opisa, nema CI provera. Footer je prazan.

Predlog je da se sajt redizajnira kao statična Astro dokumentacija, sa novim sistemom dizajna, jednim izvorom istine za navigaciju i šablonom koji svih 48 novih stranica čini brzim za izradu i održavanje.

**Rezultat posle projekta:** 67 stranica, 100% pokrivena navigacija, 0 mrtvih linkova, pretraga ⌘K, light/dark tema, SEO metadata i Lighthouse ≥ 95.

**Procena:** 36–41 čovek-dan, odnosno **oko 6 nedelja** (5–7 u zavisnosti od tempa sadržaja) sa jednim frontend inženjerom i honorarnim piscem/designerom; **3–4 nedelje** sa dva inženjera.

**Odluke koje su potrebne pre starta:** stack (Astro ili postojeći webpack), granularnost stranica (66 ili konsolidovano), brend boja/logo, da li objavljujemo `@anywhere-ui/flex` 1.1 sa SCSS-om i dark temom, i ko je vlasnik sadržaja.

---

## 1. Gde smo sada

### 1.1 Inventar

| Pokazatelj | Trenutno stanje |
|---|---|
| Dokumentacione stranice | 18 (+ 404) |
| Rute u routeru | 18 dokumentacionih + `/` + `/404` |
| Vidljivi linkovi u navigaciji | 66 stranica + 14 kategorija |
| Stranice koje nedostaju | 48 vidljivih |
| Mrtva odredišta | 62 (48 stranica + 14 starih kategorijskih URL-ova) |
| Kategorije bez stranice | 14 |
| Početna stranica | ne postoji; `/` → `/#/setup` |
| Lorem ipsum | 65 pojava u 4 stranice (Grid System, Overflow, Position, Flex) |
| Reference starog brenda | 30 pojava |
| CSS biblioteke | 251 KB minifikovano / **25,6 KB gzip** |
| Class selektori | 4.366 unikatnih varijanti |
| Stack sajta | webpack 5, vanilla JS SPA, Sass, Prism, Iconify CDN |
| Rutiranje | hash rute (`/#/setup`) |
| Pretraga | ne |
| Dark mode | ne (kod zakomentarisan) |
| Meta description / OG | ne |
| Testovi / CI | ne |
| npm paket | `@anywhere-ui/flex@1.0.2`, 6 fajlova, samo CSS |
| Live deploy | fork: CSS/JS 404; upstream: radi |

> Build nije izvršen u ovom prolazu jer `node_modules` nije instaliran u checkout-u. Nalazi su iz izvornog koda, objavljenog paketa i javnog sajta.

### 1.2 Šta je dobro i treba zadržati

- Biblioteka je stvarna i objavljena: `@anywhere-ui/flex@1.0.2`, MIT licenca.
- Postoji 18 stranica sa realnim primerima i tabelama klasa — dobra osnova za migraciju.
- Demo pristup (preview + kod) je ispravan instinkt; samo ga treba standardizovati.
- Sass arhitektura biblioteke je jasna i može ostati netaknuta.
- Statični hosting na GitHub Pages je dovoljan; ne treba backend.
- Brend „AnywhereFlex“ je prepoznatljiv i vredi ga izoštriti, ne izmišljati iz početka.

### 1.3 P0 problemi — moraju pre objave

| Problem | Dokaz | Uticaj |
|---|---|---|
| Javni fork deploy nema CSS/JS | `index.html` referencira `/styles/...` i `/js/...`; ti URL-ovi vraćaju 404, a isti fajlovi na `/anywhere-flex/...` vraćaju 200 | Sajt izgleda nestilizovano i router ne radi |
| 48 stranica nedostaje | [navigation.html](../../src/includes/navigation.html) vs [App.js](../../src/App.js) | Korisnik stalno udara u 404 |
| 14 kategorija vodi na stari kategorijski URL | `navigation.html`, 14 linkova | 404 na svakom kliku kategorije |
| Nema početne stranice | `/` preusmerava na `/#/setup` | Nema prvog utiska, nema install CTA |
| Netačan install | [setup.html](../../src/pages/general/setup.html) traži `anywhere-flex`; npm paket ne postoji | Novi korisnik ne može da instalira biblioteku |
| Netačan CDN i verzija | `anywhere-flex@1.0.0` u setup stranici | Kopirani snippet ne radi |
| SCSS uputstvo se ne može ispuniti | Paket ima 6 fajlova i nema SCSS | Korisnik ne može da prati „Variables“ i „Reuse Classes“ |
| Footer je prazan | [footer.html](../../src/includes/footer.html) | Nema navigacije ni pravnih linkova |

### 1.4 P1/P2 problemi — kvalitet i održavanje

**UX i interfejs**

- Nema pretrage; search kod je zakomentarisan u [topbar.html](../../src/includes/topbar.html).
- Nema dark moda; theme toggle je zakomentarisan.
- Sidebar ima duplirane stavke: zaglavlje grupe i link istog imena.
- Aktivna stavka se određuje substringom (`indexOf`), pa može označiti pogrešnu stranicu.
- Mobilni meni je `<a>` bez `href`, bez `aria-expanded`, bez focus trap-a i bez Escape.
- Nema „On this page“, breadcrumbs, prev/next, copy dugmeta za kod.
- Naslovi preskaču nivoe: `h2` → `h5`, što kvari outline i SEO.
- Tabele klasa nemaju horizontalni scroll na malim ekranima.
- Anchor linkovi se skroluju ispod fiksiranog topbara (nema `scroll-margin-top`).

**Sadržaj**

- 65 pojava Lorem ipsum; 30 pojava starog brenda.
- Theming stranica vodi na `href="#"` za AnywhereNG/React/Vue.
- Stare verzije i pogrešan naziv paketa na više mesta.
- Nema opisa šta je „responsive“ za svaku klasu, nema „Related“ linkova.
- Nema changelog-a, license stranice, contribution uputstva.

**Tehnika**

- `setTimeout(100)` u routeru; moguć race condition pri brzoj navigaciji.
- Prism se poziva nakon svake navigacije; sav JS i sav HTML se učitavaju unapred.
- Iconify 2.1.0 se učitava sa eksternog CDN-a; nema SRI niti offline rada.
- `Inter.ttf` postoji u repou, ali se ne koristi; nema `@font-face`.
- Nema SSG-a: svaka stranica je prazan HTML shell za pretraživače.
- `lint` script ima `|| true`, pa greške nikad ne obaraju build.
- Deploy zavisi od `scripts/docs.js` rebase magije; očigledno je već omanula.
- `--surface-hover` se koristi, ali nije definisan u `any-blue` temi.
- `origin-top-left` mapira na nevažeći `top-left` u [_transform.scss](../../src/styles/lib/src/_transform.scss).
- Duplikati: `select-*` se generišu i u `_misc.scss` i u `_userselect.scss`.
- Nema `gap-*` utility klasa; primeri u dokumentaciji ne smeju da ih koriste.

### 1.5 Trenutni izgled

Postojeći dizajn (upstream, funkcionalan) je čist ali generički: lepljivi topbar, levi sidebar, sadržaj bez desnog TOC-a, bez početne stranice i bez savremenih detalja.

![Trenutni dizajn — Setup stranica](before-setup.png)

> Napomena: ovo je upstream sajt `adaleks.github.io/anywhere-flex`. Fork deploy trenutno nema CSS/JS zbog base path baga; lokalni izgled je isti kao na slici.

---

## 2. Ciljevi i merljivi kriterijumi

### 2.1 Ciljevi za korisnika

1. U **manje od 30 sekundi** pronaći klasu, videti njen CSS i kopirati primer.
2. Razumeti responsive ponašanje i temu bez čitanja izvornog koda.
3. Moći da instalira i koristi biblioteku prateći prvu stranicu.
4. Dobiti isto iskustvo na telefonu, tabletu i desktopu, u light i dark temi.

### 2.2 Poslovni ciljevi

- Povećati broj instalacija i GitHub zvezdica kroz bolji first impression.
- Smanjiti broj pitanja „koja je prava klasa“ i „zašto mi ne radi install“.
- Pozicionirati AnywhereFlex kao ozbiljan deo Anywhere UI ekosistema.
- Omogućiti brzo dodavanje nove dokumentacije bez ručnog povezivanja ruta i navigacije.

### 2.3 KPI

| KPI | Sada | Cilj |
|---|---|---|
| Pokrivenost navigacije | 18/66 (27%) | **100%** |
| Mrtva odredišta | 62 | **0** |
| Stranice sa meta description | 0 | **100%** |
| Lorem ipsum / reference starog brenda | 65 / 30 | **0 / 0** |
| Pretraga | ne | **da, ⌘K** |
| Dark mode | ne | **da** |
| Lighthouse Performance | nije merljivo (deploy broken) | **≥ 95** |
| Lighthouse Accessibility | nije merljivo | **≥ 95, 0 critical axe** |
| LCP na 4G | nije merljivo | **< 2,0 s** |
| CLS | nije merljivo | **< 0,05** |
| Horizontalni scroll na 360 px | nepoznato | **0 stranica** |
| Deploy | broken | **zelen na svakom merge-u** |

### 2.4 Nije u obimu

- Promena imena klasa i breaking changes biblioteke.
- Nove utility klase (npr. `gap-*`, `aspect-ratio`) — to je odvojen backlog.
- CMS, korisnički računi, komentari, backend.
- Blog, pricing, marketplace.
- Prevodi sajta; sadržaj ostaje na engleskom, interni plan je na srpskom.
- Potpuni rebranding van logotipa i palete.

---

## 3. Informaciona arhitektura

### 3.1 Principi

1. **Jedan izvor istine.** Navigacija, rute, pretraga, prev/next i sitemap dolaze iz jednog manifesta, ne iz tri ručno održavana spiska.
2. **Statične, čitljive rute.** `/docs/flexbox/justify-content/` umesto `/#/justifycontent`.
3. **Tri nivoa.** Grupa → stranica → sekcija. Sidebar prikazuje grupe i stranice; desni TOC prikazuje sekcije.
4. **Nema mrtvih krajeva.** Svaki link vodi na stranicu; ako stranica još ne postoji, link se ne prikazuje.
5. **Kategorija nije stranica.** Zaglavlja grupa su collapsible dugmad, ne linkovi.
6. **Pretraga je prvi građanin.** ⌘K otvara dijalog sa rezultatima po grupama.

### 3.2 Nova struktura

| Grupa | Stranice | Ukupno | Postoje | Novo |
|---|---|---:|---:|---:|
| Getting started | Installation, Theming | 2 | 2 | 0 |
| Layout | Display, Overflow, Position, Top / Right / Bottom / Left, Z-Index | 5 | 5 | 0 |
| Flexbox | Flex Direction, Flex Wrap, Flex, Flex Grow, Flex Shrink, Order, Justify Content, Align Content, Align Items, Align Self | 10 | 10 | 0 |
| Grid | Grid System, Form Layout | 2 | 1 | 1 |
| Spacing | Padding, Margin | 2 | 0 | 2 |
| Sizing | Width, Min Width, Max Width, Height, Min Height, Max Height | 6 | 0 | 6 |
| Typography | Font Size, Font Weight, Font Style, Text Color, Text Align, Text Decoration, Text Overflow, Text Transform, Line Height, Whitespace, List Style Type | 11 | 0 | 11 |
| Background | Background Color, Background Repeat, Background Size, Background Position | 4 | 0 | 4 |
| Border | Border Radius, Border Width, Border Style, Border Color | 4 | 0 | 4 |
| Effects | Elevation, Opacity | 2 | 0 | 2 |
| Transitions | Property, Duration, Timing Function, Delay | 4 | 0 | 4 |
| Animations | Overview, Duration, Delay, Iteration, Timing Function, Fill | 6 | 0 | 6 |
| Transforms | Translate, Transform Origin, Rotate | 3 | 0 | 3 |
| Interactivity | Appearance, Cursor, Outline, Pointer Events, User Select | 5 | 0 | 5 |
| **Ukupno** |  | **66** | **18** | **48** |
| Site | Home | 1 | 0 | 1 |
| **Sve** |  | **67** | **18** | **49** |

`Migration` je uklonjena iz finalnog sajta. Konačno je 67 stranica (66 docs + home) i 49 novih (48 dokumenata + home).

Kompletna matrica svih 67 stranica i 14 kategorija je u [pages.csv](pages.csv), sa statusom, novom rutom, prioritetom i napomenom.

Početna prikazuje 12 kuriranih kartica; Transitions i Animations su na home spojeni u „Motion“, dok u sidebaru ostaju odvojene grupe.

### 3.3 Mapiranje starih u nove rute

| Staro | Novo |
|---|---|
| `/#/setup` | `/docs/getting-started/` |
| `/#/theming` | `/docs/theming/` |
| `/#/gridsystem` | `/docs/grid/grid-system/` |
| `/#/display` | `/docs/layout/display/` |
| `/#/flex-home` i `/#/flex` | `/docs/flexbox/flex/` |
| `/#/justifycontent` | `/docs/flexbox/justify-content/` |
| `stari kategorijski URL` (14 kategorija) | nema odredišta; link se uklanja |

Sve stare rute dobijaju klijentski redirect (vidi 5.10), jer GitHub Pages ne podržava serverske redirecte za hash rute.

### 3.4 Odluka: 66 stranica ili konsolidacija

**A — 66 granularnih stranica (preporuka).**

Za:

- Navigacija već obećava svaku stranicu; korisnici traže „border radius“ ili „animation delay“ direktno.
- Postojećih 18 stranica se zadržava; nema nepotrebnih redirecta.
- SEO long-tail: svaka utility grupa dobija svoj naslov i opis.
- Šablon + generisane tabele čine izradu predvidivom.

Protiv:

- 48 novih stranica je sadržajni dug; potreban je vlasnik sadržaja.
- Neke stranice su male (2–3 klase) i rizikuju da budu „tanke“.

**B — 24 konsolidovane stranice.** Jedna stranica po grupi, sa sekcijama i anchorima, uz redirecte. To je 7 dana posla umesto 12, ali gubi long-tail SEO i menja strukturu navigacije.

**Preporuka je A**, uz obavezan šablon: svaka stranica ima najmanje 250 reči, 1–3 demoa i generisanu tabelu klasa. Ako u prve dve nedelje vidimo da sadržaj ne može da prati ritam, prelazimo na B za grupe sa manje od 3 klase (Text Decoration, Text Overflow, Whitespace, Border Style, Background Repeat/Size/Position).

### 3.5 Navigacija i pretraga

- Sidebar: 14 collapsible grupa; aktivna stranica ima `aria-current="page"`.
- Topbar: logo, Docs, Getting started, Theming, Changelog (GitHub releases), search, GitHub, theme toggle, „Get started“. Playground se dodaje tek kada stranica postoji.
- Mobilni: hamburger otvara drawer sa focus trap-om, Escape zatvara, pozadina je `inert`.
- Pretraga: Pagefind indeks, modal na ⌘K/Ctrl K, strelice gore/dole, Enter, Esc, skorašnje pretrage u localStorage.
- Desni TOC: samo na ≥ 1200 px; na mobilnom collapsible `<details>`.
- Prev/next se generiše iz manifesta.
- Breadcrumbs: Docs / Grupa / Stranica.

### 3.6 URL pravila

- Sve rute imaju trailing slash: `/docs/.../`.
- Grupe su deo putanje: `/docs/{group}/{page}/`.
- Nema hash ruta u novom sajtu.
- 404 stranica nudi pretragu i 6 popularnih stranica.

---

## 4. Dizajn pravac

### 4.1 Principi

- **Tehnički, miran, vazdušast.** Mnogo belog prostora, jasna hijerarhija, malo boja.
- **Jedan akcenat.** Plava za akciju, cyan samo u gradijentu i detaljima.
- **Sadržaj je heroj.** Demo i kod su u prvom planu; dekoracija ne sme da smeta.
- **Dogfooding.** Sajt koristi AnywhereFlex klase za demo komponente; to je i dokaz da biblioteka radi.
- **Doslednost.** Isti tokeni za light/dark, iste komponente na svakoj stranici.

### 4.2 Brend i logo

- Naziv se piše **AnywhereFlex**, jedna reč, veliko A i F.
- Predlog znaka: zaobljeni kvadrat 30×30 px sa tri horizontalne „flex“ trake, gradijent `#2563EB → #06B6D4`.
- Wordmark: Inter 650, „Anywhere“ u tekstualnoj boji, „Flex“ u primarnoj.
- Favicon: znak bez wordmarka, 32×32 i 180×180.
- Tagline: **„Utility-first CSS for Anywhere UI.“**

Ako želite da zadržite postojeći wordmark, zadržavamo ga bez znaka; ostalo u planu ne zavisi od toga.

### 4.3 Boje

Site tokeni su odvojeni od library tokena da ne bi došlo do kolizije sa `--primary-color`, `--surface-card` i sl.

| Token | Light | Dark | Upotreba |
|---|---|---|---|
| `--color-bg` | `#FBFCFE` | `#080D17` | pozadina stranice |
| `--color-surface` | `#FFFFFF` | `#0F172A` | kartice, topbar |
| `--color-surface-2` | `#F5F8FD` | `#111C30` | sekcije, hover |
| `--color-text` | `#0B1220` | `#E6EDF7` | naslovi i telo |
| `--color-text-muted` | `#55637A` | `#A3B0C2` | sekundarni tekst |
| `--color-text-subtle` | `#7C8AA1` | `#7C8AA1` | meta, labele |
| `--color-border` | `#E5EAF2` | `#1E2A3D` | hairline |
| `--color-primary` | `#2563EB` | `#60A5FA` | CTA, linkovi |
| `--color-primary-hover` | `#1D4ED8` | `#93C5FD` | hover |
| `--color-primary-soft` | `#EFF6FF` | `#12233F` | highlight |
| `--color-accent` | `#06B6D4` | `#22D3EE` | gradijent |
| `--color-success` | `#059669` | `#34D399` | potvrde |
| `--color-warning` | `#D97706` | `#FBBF24` | upozorenja |
| `--color-danger` | `#DC2626` | `#F87171` | greške |
| `--color-code-bg` | `#0B1220` | `#050A12` | code blokovi |

Kontrast: primarna na belom ≈ 5,2:1; muted na `#FBFCFE` ≈ 6,4:1; dark primary na `#080D17` ≈ 7:1. Sve kombinacije moraju proći AA (4,5:1 za tekst).

**Odluka o brendu:** predlog je da site koristi `#2563EB`, a da se u docs temi override-uje `--primary-color` na istu vrednost kako bi demo primeri bili usklađeni. Paketna `any-blue` tema ostaje `#2196F3` do sledećeg minor izdanja, osim ako odlučimo da je ažuriramo u 1.1.

### 4.4 Tipografija

| Uloga | Font | Veličina / line-height | Težina | Letter-spacing |
|---|---|---|---|---|
| H1 / hero | Inter | `clamp(2.75rem, 5vw, 4.125rem)` / 1,02 | 700 | -0,05em |
| H2 | Inter | `clamp(1.75rem, 3vw, 2.125rem)` / 1,12 | 650 | -0,035em |
| H3 | Inter | `1.25rem` / 1,3 | 600 | -0,02em |
| Lead | Inter | `1.0625rem` / 1,65 | 400 | -0,01em |
| Body | Inter | `1rem` / 1,65 | 400 | -0,01em |
| Meta / small | Inter | `0.75rem` / 1,5 | 500 | 0 |
| Code | JetBrains Mono | `0.8125rem` / 1,7 | 400 | 0 |

- Inter je već u repou (`src/fonts/Inter.ttf`) ali se ne koristi. Nabaviti **woff2** (subset latin), dodati `@font-face`, `font-display: swap`, preload za hero.
- JetBrains Mono dodati kao woff2; ukupno fontova ≤ 120 KB.
- `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` za Inter; `font-optical-sizing: auto`.
- Maksimalna dužina reda: 68ch.

### 4.5 Prostor, radius, senke

- Spacing skala: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128 px.
- Radius: 6 px (mali), 10 px (kontrole), 14 px (kartice), 20 px (hero), 999 px (pill).
- Senke: `sm` za kartice, `md` za hover, `lg` za hero/playground.
- Grid: 12 kolona, gutter 24 px, max-width 1216 px.
- Breakpointi: 576, 768, 992, 1200 px (usklađeno sa bibliotekom).
- Sidebar se sklanja ispod 1024 px; TOC ispod 1200 px.

### 4.6 Layout

**Home:** topbar 64 px; hero 2 kolone (1.02fr / 0.98fr); stats traka; 3 feature kartice; 12 kategorija u 4 kolone; code split; footer.

**Docs:** topbar 64 px; grid `232px minmax(0, 1fr) 190px`, gap 32/40 px, max-width 1216 px; sidebar sticky; sadržaj 640–760 px; TOC sticky.

**Mobile:** topbar 56–64 px; drawer 280 px; sadržaj puna širina; tabele horizontalno skroluju; code blokovi imaju copy dugme i horizontalni scroll.

### 4.7 Komponente

| Komponenta | Namena | Stanja |
|---|---|---|
| Button | primarna, sekundarna, ghost, icon | hover, focus-visible, active, disabled |
| Badge / Kbd | verzija, „Responsive“, prečice | — |
| Search pill + dialog | pretraga | idle, loading, results, empty |
| Theme toggle | light/dark/system | — |
| Sidebar group | collapsible grupa | open, closed, active |
| Breadcrumbs | orijentacija | — |
| TOC | sekcije stranice | active, hover |
| Demo frame | preview/code, viewport, copy | preview, code, mobile/tablet/desktop |
| Class table | klasa, CSS, responsive | sticky header, scroll |
| Callout | info, warning, tip | — |
| Code block | syntax highlight, copy, tabs | light/dark |
| Pagination | prev/next | — |
| Toast | „Code copied“ | auto-dismiss |
| Empty state / 404 | pretraga + popularne stranice | — |

### 4.8 Ključni ekrani

**Početna** — hero sa live flex playground-om, install komanda, stats, feature kartice, kategorije, code primer, footer.

![Predlog — početna stranica](mockup-home.png)

**Docs stranica** — sidebar, breadcrumbs, demo, generisana tabela klasa, responsive napomena, prev/next, TOC.

![Predlog — docs stranica](mockup-docs.png)

> Oba snimka su koncepti za odobrenje pravca, ne finalni copy ni finalna implementacija. HTML/CSS izvori su u istom folderu (`mockup-home.html`, `mockup-docs.html`, `mockup.css`).

### 4.9 Motion

- Trajanja: 120 ms (micro), 180 ms (hover), 240 ms (drawer).
- Easing: `cubic-bezier(0.2, 0.7, 0.3, 1)`.
- Page enter: fade + 4 px translate; bez parallax-a.
- `prefers-reduced-motion: reduce` isključuje sve osim instant promena.
- Playground kontroliše klase bez animacije layout-a; samo boje i senke.

### 4.10 Pristupačnost

- Cilj: **WCAG 2.2 AA**.
- Skip link, semantični landmark-i, jedan `h1` po stranici.
- Fokus ring: `0 0 0 3px rgba(37,99,235,.35)`, samo `:focus-visible`.
- Mobilni meni i search dialog: focus trap, Escape, vraćanje fokusa.
- Tabele: `caption`, `scope`, wrapper sa `tabindex="0"` i labelom.
- Demo preview nije keyboard trap; dekorativni elementi `aria-hidden`.
- Boja nikad nije jedini indikator.
- Testirati: axe, tastatura, NVDA/VoiceOver spot check, zoom 200%, 320 px.

---

## 5. Tehnička arhitektura

### 5.1 Preporuka: Astro SSG

Predlog je da se dokumentacioni sloj prebaci na **Astro + MDX + SCSS**, a biblioteka ostane u postojećem Sass build-u.

| Kriterijum | Astro (preporuka) | Postojeći webpack SPA (fallback) |
|---|---|---|
| SEO / SSG | Da, statični HTML po stranici | Ne, hash SPA |
| Authoring | MDX + frontmatter | Ručni HTML + JS wrapper |
| JS na klijentu | Gotovo nula | Ceo app bundle |
| Search | Pagefind, build-time | Ručno |
| Code highlight | Expressive Code, build-time | Prism u runtime-u |
| Migracija | 3–5 dana | 0 dana, ali dug ostaje |
| Rizik | Nizak/medium | Nizak, ali kvalitet ostaje niži |

Astro ne menja biblioteku; samo menja način na koji se dokumentacija gradi. Ako tim ne može da prihvati migraciju, radimo fallback, ali računamo +30% na rok i gubimo SSG/SEO prednost.

### 5.2 Ciljna struktura

```text
src/
├── pages/
│   ├── index.astro
│   ├── docs/[...slug].astro
│   └── 404.astro
├── layouts/
│   ├── BaseLayout.astro
│   └── DocsLayout.astro
├── components/
│   ├── ui/            # Button, Badge, Callout, Kbd, Toast
│   ├── docs/          # Sidebar, TOC, Demo, ClassTable, Pager
│   └── home/          # Hero, Playground, Features, CategoryGrid
├── content/
│   └── docs/          # MDX po stranici
├── data/
│   ├── navigation.ts  # jedini izvor istine
│   └── utilities.generated.json
├── styles/
│   ├── tokens.css
│   ├── base.css
│   ├── docs.css
│   ├── lib/           # postojeći library Sass
│   └── themes/        # any-blue + docs override
scripts/
├── extract-utilities.mjs
└── check-docs.mjs
```

### 5.3 Model stranice

```yaml
---
title: Justify Content
description: Control how flex items are distributed along the main axis.
group: flexbox
order: 7
since: 1.0.0
responsive: true
classes:
  - justify-content-start
  - justify-content-end
  - justify-content-center
  - justify-content-between
  - justify-content-around
  - justify-content-evenly
related: [align-items, align-content]
---
```

Telo stranice je MDX. Demo se piše kao komponenta sa preview-om i kodom:

```mdx
<Demo title="Space between" code={`<div class="flex justify-content-between">...</div>`}>
  <div class="flex justify-content-between">...</div>
</Demo>
```

`ClassTable` se ne piše ručno: dobija listu klasa iz frontmatter-a i prevlači CSS iz generisanog manifesta.

### 5.4 Jedan izvor istine za klase

`scripts/extract-utilities.mjs` parsira kompajlirani `dist/lib/anywhere-flex.css` (PostCSS) i pravi `utilities.generated.json`. Zato CI prvo pokreće `npm run build-lib` (ili se generisani JSON čuva u repou i osvežava u istom koraku); docs build ne sme da zavisi od ručno zalepljenog CSS-a, npr.:

```json
{
  "justify-content-between": {
    "declarations": ["justify-content: space-between"],
    "responsive": true,
    "states": []
  }
}
```

`check-docs.mjs` u CI-ju proverava:
- svaka klasa iz frontmatter-a postoji u manifestu;
- nema klase koja nije u CSS-u;
- svaka navigaciona ruta ima stranicu;
- nema starih kategorijskih URL-ova, `Lorem ipsum`, starog brenda i starih verzija;
- svaka stranica ima `title`, `description`, `h1`;
- interni linkovi vraćaju 200 u build izlazu.

Ovim se trajno rešava problem „navigacija obećava, CSS ne sadrži“.

### 5.5 Pretraga

- **Pagefind** indeksira build izlaz; nema servera.
- Custom modal: ⌘K/Ctrl K, `/` kao alternativa, strelice, Enter, Esc.
- Rezultati grupisani po kategoriji; prikazuju naslov, grupu i snippet.
- Indeks se učitava tek na prvi otvor (lazy), da ne ulazi u initial JS.
- „Nema rezultata“ nudi 4 popularne stranice i link ka GitHub issue-u.

### 5.6 Code blokovi

- **Expressive Code** (Astro integracija) sa Shiki.
- Dual theme: `github-light` / `github-dark`, bez runtime JS.
- Copy dugme, jezička oznaka, line numbers, opciono highlight linije.
- Demo code koristi isti HTML koji se renderuje u preview-u; nema duplog održavanja.

### 5.7 Dark mode

- `data-theme="light|dark"` na `<html>`; sistemska tema je default.
- Inline blocking script pre paint-a, bez FOUC-a.
- Toggle čuva izbor u `localStorage`; meni ima Light / Dark / System.
- Svi site tokeni imaju dark vrednosti; library demo tokeni dobijaju `any-blue-dark` temu ili scoped override.
- Expressive Code prati temu.
- Provera kontrasta za sve kombinacije; screenshot testovi u obe teme.

### 5.8 SEO

- Po stranici: `title`, `description` (140–160 karaktera), canonical, OG/Twitter.
- OG slika 1200×630; prvo statična brendirana, kasnije generisana po stranici.
- `sitemap.xml`, `robots.txt`.
- JSON-LD: `TechArticle` + `BreadcrumbList` za docs; `SoftwareApplication` za home.
- `h1 → h2 → h3` hijerarhija; opisni `alt`.
- 404 vraća `404.html`; GitHub Pages ga automatski servira.

### 5.9 Deploy i base path

Trenutni bug: build koristi `publicPath: '/'`, a deploy je na `/anywhere-flex/`. Zato live nema CSS/JS. Rešenje:

- Astro `base: process.env.PUBLIC_BASE_PATH || '/'`.
- Produkcija: `PUBLIC_BASE_PATH=/anywhere-flex/ npm run build`.
- `site: 'https://gjovanovicst.github.io'`, `trailingSlash: 'always'`.
- Ukloniti `scripts/docs.js` rebase hack.
- GitHub Actions: build → `actions/upload-pages-artifact` → `actions/deploy-pages`.
- CI test koji otvara build i proverava da svi `link`/`script` URL-ovi vraćaju 200 pod base path-om.

### 5.10 Redirecti starih hash ruta

Mali inline script na home i 404 stranici:

```js
const map = {
  '/setup': '/docs/getting-started/',
  '/theming': '/docs/theming/',
  '/gridsystem': '/docs/grid/grid-system/',
  '/flex-home': '/docs/flexbox/flex/',
  '/flex': '/docs/flexbox/flex/',
  // ... sve stare rute
};

const key = location.hash.replace(/^#/, '');
if (map[key]) location.replace(map[key] + location.search);
```

Za stare linkove ka `stari kategorijski URL` nema šta da se redirectuje — ti linkovi nikad nisu bili validni; uklanjaju se.

### 5.11 Performanse

| Metrika | Budžet |
|---|---|
| Initial JS | ≤ 30 KB gzip |
| CSS (site + library) | ≤ 45 KB gzip |
| Fontovi | ≤ 120 KB, 2 fajla |
| LCP (4G) | < 2,0 s |
| CLS | < 0,05 |
| INP | < 200 ms |
| Lighthouse | ≥ 95 sve kategorije |
| Build | < 30 s |

- Astro šalje nula JS-a osim ostrva: tema, search, mobilni meni, copy, playground.
- Iconify CDN se uklanja; koristi se lokalni SVG set (Lucide) ili `astro-icon` sa build-time ikonama.
- Slike: WebP/AVIF, `width`/`height`, lazy ispod folda.
- Library CSS se učitava jednom, kao deo site CSS-a; 25,6 KB gzip je prihvatljivo.

### 5.12 CI i testiranje

Na svaki PR:

1. `npm ci`
2. `npm run build-lib` (CSS + manifest klasa)
3. `npm run check` (Astro/TypeScript)
4. `npm run build`
5. `npm run check:docs` (klase, rute, placeholderi)
6. link checker nad `dist/www`
7. axe smoke test (Playwright) na 5 ključnih stranica
8. Lighthouse CI na home + 2 docs stranice
9. size-limit za JS/CSS

Na `main`: deploy na GitHub Pages. Bez zelenog CI-ja nema merge-a.

### 5.13 Analitika i feedback (opciono)

- Privacy-friendly analitika (Plausible/Umami) ili ništa u prvoj fazi.
- Meriti: pretrage bez rezultata, 404 putanje, klik na install/copy, odlazak na GitHub/npm.
- „Was this page helpful?“ bez backend-a: link ka GitHub issue template-u ili lokalni localStorage (manje korisno). Preporuka: odložiti do posle launch-a.

---

## 6. Plan izrade

### 6.1 Faze

| Faza | Trajanje | Ključni deliverable | Vlasnik |
|---|---|---:|---|
| 0. Odluke i priprema | 2 dana | Odobren stack, IA, brend, scope; branch; baseline | PO + lead |
| 1. Fondacija | 6 dana | Astro setup, tokeni, shell, 3 pilot stranice, CI, deploy preview | Frontend |
| 2. Home + postojeće stranice | 6 dana | Nova početna + 18 redizajniranih stranica + Form Layout, bez lorem/starog brenda | Frontend + writer |
| 3. Nove stranice | 12 dana | 48 novih stranica po šablonu, sve grupe | Writer + frontend |
| 4. Poliranje | 5 dana | Search, dark mode, a11y, SEO, performanse | Frontend |
| 5. QA i launch | 3 dana | Cross-browser, link check, Lighthouse, objava | QA + lead |
| **Ukupno** | **34 dana** |  |  |
| Rezerva 15% | 5 dana | Neočekivani sadržaj/tech dug |  |
| **Planirano** | **~39 čovek-dana** |  |  |

### 6.2 Šestonedeljni ritam

| Nedelja | Fokus | Izlaz |
|---|---|---|
| 1 | Odluke, Astro spike, tokeni, shell, 3 pilot stranice, CI | Odobren dizajn sistem i tehnički pravac |
| 2 | Home + svih 18 postojećih stranica + Form Layout (20); sadržajni QA | Sajt „liči na sebe“, nema mrtvih linkova |
| 3 | Spacing, Sizing, Typography, Background, Border, Effects (29 stranica) | 49/67 stranica |
| 4 | Transitions, Animations, Transforms, Interactivity (18 novih) | 67/67 stranica |
| 5 | Search, dark mode, a11y, SEO, performanse | Release kandidat |
| 6 | Cross-browser, link check, Lighthouse, launch | Javno |

Ako sadržaj radi jedna osoba, dodati 1–2 nedelje. Ako rade dva inženjera, faze 1–2 i 4 mogu paralelno, pa je realno 3–4 nedelje.

### 6.3 MVP za 10–12 radnih dana

Ako je vreme kritično, prvo pustiti release 1:

1. Popraviti base path i deploy (dan 1).
2. Novi shell + početna stranica.
3. Redizajniranih 18 postojećih stranica, bez lorem ipsum i starog brenda.
4. Navigacija bez mrtvih linkova: stranice koje nisu spremne se ne prikazuju.
5. Tačan install, CDN i theme snippet.
6. Dark mode (opciono ako stigne).
7. Deploy na produkciju.

Time se odmah dobija upotrebljiv sajt; 48 novih stranica ide u release 2.

### 6.4 Redosled stranica po prioritetu

| Prioritet | Stranice | Broj |
|---|---|---:|
| P0 | Home, Installation, Theming, Display, Overflow, Position, Flex Direction, Flex Wrap, Flex, Justify Content, Grid System, Padding, Margin, Text Color, Elevation | 15 |
| P1 | Layout ostalo, Flexbox ostalo, Form Layout, Sizing, Typography osnovno, Background Color, Border Radius/Width/Color, Effects, Transitions osnovno, Animations overview, Cursor, User Select | 28 |
| P2 | Text Decoration/Overflow/Transform, Whitespace, List Style, Background Repeat/Size/Position, Border Style, Transition Timing/Delay, Animation Duration/Delay/Iteration/Timing/Fill, Translate/Origin/Rotate, Appearance, Outline, Pointer Events | 24 |

P0 stranice su one koje korisnik najčešće traži i koje pokazuju vrednost biblioteke. P2 stranice su male, ali moraju postojati da bi navigacija bila kompletna.

### 6.5 Definition of Done (po stranici)

- [ ] Ruta postoji i vraća 200.
- [ ] `title` i `description` su jedinstveni.
- [ ] `h1`, lead i meta (responsive, verzija, datum) postoje.
- [ ] Najmanje 1 live demo + copy-ready kod.
- [ ] Tabela klasa je generisana/proverena protiv CSS-a.
- [ ] Responsive ponašanje je objašnjeno i testirano.
- [ ] Light i dark tema izgledaju ispravno.
- [ ] 360 px: nema horizontalnog scroll-a.
- [ ] Tastatura: sve interaktivno je dostupno.
- [ ] Nema Lorem ipsum, starog brenda, `href="#"` ili stare verzije.
- [ ] Interni linkovi i slike rade.
- [ ] Stranica je u navigaciji, pretrazi, sitemap-u i prev/next lancu.
- [ ] Prošla je `check:docs`, link checker i axe smoke.

### 6.6 Uloge

| Uloga | Odgovornost |
|---|---|
| Product owner | odluke, prioriteti, odobravanje copy-ja |
| Tech lead / frontend | Astro, komponente, CI, deploy, performanse |
| Designer (honorarno) | tokeni, komponente, vizuelni QA, OG slike |
| Technical writer | 48 stranica, demoi, tačnost klasa, ton |
| Reviewer / QA | a11y, cross-browser, link check, finalni prolaz |

Minimum: 1 frontend + 1 writer (pola vremena 3–4 nedelje). Bez vlasnika sadržaja projekat će stati na 18 stranica.

---

## 7. Sadržajni standard

### 7.1 Šablon stranice

1. Breadcrumbs.
2. H1 + jedna rečenica opisa.
3. Meta: responsive da/ne, verzija, datum ažuriranja, vreme čitanja.
4. „On this page“ (desno).
5. Kratak overview (2–4 rečenice).
6. 1–3 demoa sa Preview/Code.
7. Class reference tabela: klasa, CSS, responsive, napomena.
8. Responsive sekcija sa konkretnim primerom.
9. Related links.
10. Prev/next + „Edit on GitHub“.

### 7.2 Ton i jezik

- Engleski, drugo lice, kratke rečenice: „Use `justify-content-between` to…“
- Bez marketing praznih fraza; svaka tvrdnja mora imati primer.
- Konzistentno: **AnywhereFlex**, **Anywhere UI**, `class`, „utility“, „breakpoint“, „theme“.
- Velika slova u naslovima samo za prvu reč i imena (sentence case).

### 7.3 Obavezno popraviti u sadržaju

| Stavka | Sada | Treba |
|---|---|---|
| npm instalacija | `npm install anywhere-flex --save` | `npm i @anywhere-ui/flex` |
| CDN | `unpkg.com/anywhere-flex@1.0.0/...` | `unpkg.com/@anywhere-ui/flex@1.0.2/...` |
| Theme | `anywhere-flex/themes/any-blue.css` | `@anywhere-ui/flex/themes/any-blue.css` |
| SCSS | „importuj iz node_modules“ | Ili objaviti SCSS u paketu ili jasno reći „clone repo“ |
| Verzija | 1.0.0 | 1.0.2 (ili „latest“) |
| stari brend | 30 pojava | 0 |
| Lorem ipsum | 65 pojava | 0 |
| Theming linkovi | `href="#"` | prave stranice ili ukloniti |
| Naslovi | `h2` → `h5` | `h1` → `h2` → `h3` |

**Pre objave obavezno potvrditi:** da li `@anywhere-ui/flex` dobija novo izdanje sa SCSS fajlovima i dark temom. Ako ne, setup stranica mora da opiše samo CSS/CDN put i „clone repo“ za custom build.

### 7.4 Demo pravila

- Koristiti realan UI sadržaj (dashboard, kartica, forma), ne „Lorem ipsum“.
- Ne koristiti klase kojih nema u biblioteci; posebno ne `gap-*`.
- Demo mora da radi bez JS-a; JS samo menja klase/prikaz.
- Svaki demo ima kratak naslov i objašnjenje šta se menja.
- Responsive demo prikazuje `md:`/`lg:` ponašanje, ne samo desktop.

---

## 8. Rizici

| Rizik | Verovatnoća | Uticaj | Mitigacija |
|---|---|---|---|
| 48 novih stranica ne stiže | visoka | visok | Šablon + data; writer; fallback konsolidacija za male grupe; MVP release |
| Astro migracija se oduži | srednja | srednji | 5-dnevni pilot na 3 stranice; fallback webpack; branch kao rollback |
| Live deploy ostane broken | visoka | visok | Popraviti base path odmah; CI test asset URL-ova |
| Paket nema SCSS, a docs ga obećava | visoka | srednji | Objaviti 1.1 sa SCSS-om ili prepisati setup; odluka pre copy-ja |
| Dark mode nije konzistentan | srednja | srednji | Tokeni, `any-blue-dark`, vizuelni QA u obe teme |
| Navigacija i CSS se ponovo raziđu | srednja | visok | Manifest + `check:docs` u CI-ju |
| Scope creep (nove klase, blog, playground) | visoka | srednji | Change control; samo dogovoreni scope |
| Nema vlasnika sadržaja | srednja | visok | Imenovati osobu pre faze 3; nedeljni review |
| External CDN / fontovi | niska | nizak | Self-host svega; preload; fallback font |
| Browser compat | niska | nizak | Last 2 versions; test Safari/Firefox/Chrome |

---

## 9. Odluke koje tražimo

1. **Stack:** Astro (preporuka) ili ostajemo na webpack SPA?  
   *Preporuka: Astro; fallback samo ako tim ne može da odvoji 5 dana.*
2. **Granularnost:** 66 granularnih stranica (preporuka) ili 24 konsolidovane?  
   *Preporuka: 66, sa obaveznim šablonom i 250+ reči po stranici.*
3. **Brend:** novi znak + `#2563EB` (preporuka) ili zadržati postojeći wordmark i `#2196F3`?  
   *Preporuka: novi znak i plava; library tema se override-uje samo u docs-u.*
4. **Paket:** objavljujemo li `@anywhere-ui/flex@1.1.0` sa SCSS-om i dark temom?  
   *Preporuka: da, minimalno izdanje; bez toga setup stranica ne može biti tačna.*
5. **Scope:** zasebna Playground stranica i Cheatsheet?  
   *Preporuka: hero playground na home je obavezan; zasebna `/playground/` stranica i Cheatsheet su P2 ako ostane vremena. Migration je uklonjena.*
6. **Tim:** ko je vlasnik sadržaja i koliko dana nedeljno?  
   *Minimum: 3 dana nedeljno za 48 stranica.*

### Šta odmah možemo da uradimo (1–2 dana, nezavisno od redizajna)

- Popraviti base path i redeployovati da sajt ponovo ima CSS/JS.
- Zameniti pogrešne npm/CDN snippet-e.
- Sakriti 48 linkova bez stranica ili ih označiti „coming soon“.
- Ukloniti Lorem ipsum i stari brend iz postojećih stranica.

Ovo je „preživljavanje“ sajta dok traje redizajn; ne zamenjuje plan.

### Predlog prvih 5 dana ako odobrite

| Dan | Posao |
|---|---|
| 1 | Potvrda odluka, branch `redesign/astro`, Astro spike, baseline Lighthouse |
| 2 | Tokeni, `BaseLayout`, topbar/sidebar/footer, tamna tema |
| 3 | 3 pilot stranice (Installation, Grid System, Justify Content), `Demo` i `ClassTable` |
| 4 | Home hero + playground, CI (`check:docs`, link check), deploy preview |
| 5 | Review sa vama, popravke, odluka o nastavku faze 2 |

---

## 10. Prilozi

- [pages.csv](pages.csv) — matrica svih 67 stranica i 14 kategorija (status, ruta, prioritet).
- [before-setup.png](before-setup.png) — trenutni dizajn (upstream).
- [mockup-home.png](mockup-home.png) — predlog početne.
- [mockup-docs.png](mockup-docs.png) — predlog docs stranice.
- [mockup-home.html](mockup-home.html), [mockup-docs.html](mockup-docs.html), [mockup.css](mockup.css) — izvori koncepata.
- [screenshots/home.png](screenshots/home.png) i [screenshots/docs.png](screenshots/docs.png) — snimci implementiranog sajta.

### Dokazi iz koda

- Rute: [App.js](../../src/App.js) — 18 dokumentacionih ruta + `/` i `/404`.
- Navigacija: [navigation.html](../../src/includes/navigation.html) — 66 vidljivih stranica + 14 starih kategorijskih URL-ova.
- Setup: [setup.html](../../src/pages/general/setup.html) — pogrešan paket, verzija i SCSS uputstvo.
- Footer: [footer.html](../../src/includes/footer.html) — prazan.
- Topbar: [topbar.html](../../src/includes/topbar.html) — zakomentarisana pretraga i tema.
- Transform bug: [_transform.scss](../../src/styles/lib/src/_transform.scss) — `origin-top-left` → `top-left`.
- Theme: [any-blue.scss](../../src/styles/lib/themes/any-blue.scss) — nema `--surface-hover`.
- Deploy: [scripts/docs.js](../../scripts/docs.js) — rebase hack; [webpack.prod.js](../../config/webpack.prod.js) — `publicPath: '/'`.

---

*Plan je napisan na osnovu stanja repoa na dan 7.12.2026. Brojevi stranica i linkova su izvedeni iz `navigation.html` i `App.js`; build nije pokretan jer `node_modules` nije instaliran.*
