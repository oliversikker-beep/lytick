# Lytick — Design System

Opdateret: maj 2026

Dette dokument beskriver det komplette visuelle designsystem for Lytick-appen. Alt design er defineret i `src/constants/theme.ts` og `App.tsx`.

---

## Typografi

Appen bruger udelukkende **Inter** (Google Fonts) i fire vægte, indlæst via `@expo-google-fonts/inter`.

| Token | Font | Vægt | Primær brug |
|---|---|---|---|
| `fonts.regular` | Inter 400 Regular | Normal | Brødtekst, beskrivelser, labels |
| `fonts.medium` | Inter 500 Medium | Medium | Underoverskrifter, sekundære værdier |
| `fonts.semiBold` | Inter 600 SemiBold | Semi-fed | Kortoverskrifter, tal, knaptekst |
| `fonts.bold` | Inter 700 Bold | Fed | Primære overskrifter, ticker-symboler |

Inter er valgt for sin høje læsbarhed på små skærme, sine klare cifre (vigtigt for kurstal) og sin neutrale, professionelle karakter.

---

## Farvepalette

Appen understøtter to temaer: **mørkt** (primær) og **lyst**. Begge temaer deler de samme semantiske farver — kun baggrunds- og tekstfarver skifter.

### Primærfarver

| Token | Hex | Brug |
|---|---|---|
| `primary` / `accent` | `#00D4FF` | Primærfarve — cyan. Bruges til aktive elementer, links, highlights og køb-indikatorer |
| `primaryDark` | `#00AACC` | Mørkere variant til pressed/hover states |
| `danger` | `#FF4D6A` | Sælg-indikator, tab, fejlbeskeder |
| `warning` | `#FFB800` | Hold-indikator, advarsler |

### Mørkt tema (primær)

| Token | Hex | Brug |
|---|---|---|
| `background` | `#0D1B2A` | App-baggrund |
| `card` | `#132236` | Kortbaggrund |
| `cardBorder` | `#1E3248` | Kortramme og separatorer |
| `inputBackground` | `#1E3248` | Input-felter |
| `tabBar` | `#0D1B2A` | Tab-bar baggrund |
| `tabBarBorder` | `#1E3248` | Tab-bar top-border |
| `tabBarActive` | `#00D4FF` | Aktiv tab-ikon og label |
| `tabBarInactive` | `#4A6080` | Inaktive tab-ikoner |
| `text` | `#E8F0F8` | Primær tekst |
| `textSecondary` | `#8A9BB0` | Sekundær tekst |
| `textMuted` | `#4A6080` | Dæmpet tekst (metadata, hints) |
| `shadow` | `rgba(0,0,0,0.50)` | Kortskygger |
| `chartLine` | `#00D4FF` | Kursgraf linje |
| `chartFill` | `rgba(0,212,255,0.12)` | Kursgraf fyld under linjen |

### Lyst tema

| Token | Hex | Brug |
|---|---|---|
| `background` | `#F0F4F8` | App-baggrund |
| `card` | `#FFFFFF` | Kortbaggrund |
| `cardBorder` | `#DDE3EA` | Kortramme og separatorer |
| `inputBackground` | `#EBF0F6` | Input-felter |
| `tabBar` | `#FFFFFF` | Tab-bar baggrund |
| `tabBarBorder` | `#DDE3EA` | Tab-bar top-border |
| `tabBarActive` | `#00D4FF` | Aktiv tab-ikon og label |
| `tabBarInactive` | `#8A9BB0` | Inaktive tab-ikoner |
| `text` | `#0D1B2A` | Primær tekst |
| `textSecondary` | `#4A5568` | Sekundær tekst |
| `textMuted` | `#8A9BB0` | Dæmpet tekst |
| `shadow` | `rgba(0,0,0,0.08)` | Kortskygger |
| `chartLine` | `#00D4FF` | Kursgraf linje |
| `chartFill` | `rgba(0,212,255,0.10)` | Kursgraf fyld under linjen |

---

## Semantiske farver (tema-uafhængige)

Disse farver er identiske i begge temaer og bruges konsekvent til finansielle signaler:

| Farve | Hex | Betydning |
|---|---|---|
| **Cyan** | `#00D4FF` | Køb / positiv / aktiv |
| **Rød** | `#FF4D6A` | Sælg / tab / fare |
| **Gul** | `#FFB800` | Hold / neutral / advarsel |

---

## App-konfiguration

| Parameter | Værdi |
|---|---|
| App-navn | Lytick |
| Bundle ID (iOS) | `com.ddaappdev.lytick` |
| Package (Android) | `com.ddaappdev.lytick` |
| Splash baggrund | `#0D1B2A` |
| Android adaptive icon baggrund | `#0D1B2A` |
| Orientering | Portrait only |
| Interface style | Automatic (følger systemindstilling) |

---

## Designprincipper

Det **mørke tema er primærtemaet** og udgangspunktet for alle designbeslutninger. Den mørke marineblå baggrund (`#0D1B2A`) kombineret med cyan accent (`#00D4FF`) giver et professionelt, finansielt udtryk der minder om Bloomberg Terminal og professionelle handelsplatforme.

Farvehierarkiet er enkelt: kun én accentfarve (cyan) der "lyser op" mod den mørke baggrund, suppleret af rød og gul udelukkende til finansielle signaler. Der bruges ingen dekorative farver.
