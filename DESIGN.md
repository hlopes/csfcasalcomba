---
name: Centro Social da Freguesia de Casal Comba
description: A quiet, airy cream-and-teal site where the building and the six respostas sociais are the content.
colors:
  primary: '#0e7490'
  primary-dark: '#22b8d4'
  primary-foreground: 'oklch(0.985 0 0)'
  primary-foreground-dark: 'oklch(0.205 0 0)'
  band: '#0e7490'
  band-dark: '#0e5e74'
  on-band: '#ffffff'
  ink: '#1f2033'
  ink-dark: '#f4f4f5'
  foreground: '#52536b'
  foreground-dark: '#cccccc'
  background: '#faf7f2'
  background-dark: '#121212'
  surface: '#f2ede4'
  surface-dark: '#1a1a1a'
  hairline: 'oklch(0.922 0 0)'
  hairline-dark: 'oklch(1 0 0 / 10%)'
typography:
  display:
    fontFamily: 'Lexend, ui-sans-serif, sans-serif'
    fontSize: 'clamp(2.5rem, 5.4vw, 4.75rem)'
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: '-0.03em'
  headline:
    fontFamily: 'Lexend, ui-sans-serif, sans-serif'
    fontSize: 'clamp(2.25rem, 4vw, 3.25rem)'
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: '-0.025em'
  title:
    fontFamily: 'Lexend, ui-sans-serif, sans-serif'
    fontSize: '1.875rem'
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: '-0.02em'
  title-sm:
    fontFamily: 'Lexend, ui-sans-serif, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 400
    lineHeight: 1.375
  body-lead:
    fontFamily: 'Source Sans 3, ui-sans-serif, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: 'Source Sans 3, ui-sans-serif, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: '26px'
  label:
    fontFamily: 'Source Sans 3, ui-sans-serif, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: '0.14em'
  nav:
    fontFamily: 'Lexend, ui-sans-serif, sans-serif'
    fontSize: '0.8125rem'
    fontWeight: 400
    letterSpacing: '0.12em'
  button:
    fontFamily: 'Source Sans 3, ui-sans-serif, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 600
    letterSpacing: '0.08em'
rounded:
  md: '8px'
  lg: '10px'
  xl: '14px'
  2xl: '16px'
  panel: '32px'
  full: '9999px'
spacing:
  gutter: '20px'
  gutter-md: '32px'
  container: '1390px'
  header: '76px'
  header-lg: '88px'
  section: '112px'
  section-lg: '160px'
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.primary-foreground}'
    typography: '{typography.button}'
    rounded: '{rounded.md}'
    padding: '0 28px'
    height: '52px'
  button-inverse:
    backgroundColor: '{colors.on-band}'
    textColor: '{colors.band}'
    typography: '{typography.button}'
    rounded: '{rounded.md}'
    padding: '0 28px'
    height: '52px'
  link-arrow:
    textColor: '{colors.primary}'
    typography: '{typography.body}'
    height: '44px'
  link-underline-caps:
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    height: '44px'
  nav-link:
    textColor: '{colors.ink}'
    typography: '{typography.nav}'
    height: '44px'
  nav-link-active:
    textColor: '{colors.primary}'
  chip-value:
    textColor: '{colors.ink}'
    rounded: '{rounded.full}'
    padding: '6px 14px'
  badge-enrolment:
    backgroundColor: '{colors.background}'
    textColor: '{colors.ink}'
    typography: '{typography.label}'
    rounded: '{rounded.full}'
    padding: '6px 12px'
  card-response-media:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.2xl}'
  band-panel:
    backgroundColor: '{colors.band}'
    textColor: '{colors.on-band}'
    rounded: '{rounded.panel}'
    padding: '80px 64px'
  footer:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.foreground}'
---

# Design System: Centro Social da Freguesia de Casal Comba

## Overview

**Creative North Star: "The Open Door on Rua da Portela"**

A quiet, airy system for a real local institution. The ground is warm cream paper, the text is slate, and a single teal does every job an accent has to do. Content carries the page: the building itself, the six respostas sociais with their ages and hours, and the people to call. Display type is large and light (Lexend 300), body type is plain and legible (Source Sans 3), and structure comes from generous vertical space and hairline rules rather than boxes, fills or shadows.

The system replaces the previous look, a dark full-bleed video hero with an overlaid slogan followed by alternating image/text feature blocks. That look is rejected, not retired: do not bring it back on any page. The page should read like a well-kept noticeboard: calm, factual, easy for an older reader on a phone.

Scope: the homepage (`/`), the site-wide header and footer, and the theme toggle carry this system. The inner pages (A Instituição, Infância, Área Sénior, Projetos e Parcerias, Documentos, Organograma, Contacto, 404) are **not yet migrated**: they still use the older HeroSecondary, SectionWrapper and Tabs components and the legacy tokens. Migrate them toward this document; do not copy their styling into new work.

**Key Characteristics:**

- Cream ground, slate text, teal as the only UI accent, in light and dark themes.
- Lexend Light at large sizes; Source Sans 3 for everything read at length.
- Hairline rules and whitespace instead of cards with borders and shadows.
- One organic geometric motif: a tinted disc or soft-cornered image with a thin offset outline ring.
- Small uppercase tracked labels name data fields, never decorate headings.
- Gentle, one-time rise-in motion; all hovers are small and 300ms.

## Colors

Warm neutral paper with one cool teal voice; dark mode swaps to near-black with a brighter cyan-teal so the accent keeps its contrast.

### Primary

- **Casal Comba Teal** (`primary`; dark `primary-dark`): the only UI accent. Links and arrow links, the primary button, the active nav item, nav separator dots, focus rings (3px solid, 2px offset), selection tint (24% mix), the tinted hero disc (10–12%), outline rings (35%), icon chips (10%), the teal word in display headlines and acronyms in card titles.
- **Deep Band Teal** (`band`; dark `band-dark`): the solid teal field. The 3px top bar of the header, the membership band panel and the floating IPSS badge. In light mode it equals Primary; in dark mode it deepens so white text on it stays above AA.
- **On Band** (`on-band`): white text on Band, at 100% for headings and 90% for body.

### Neutral

- **Ink** (`ink`; dark `ink-dark`): headings, nav, field labels, chip text, the hamburger lines. The darkest text on the page.
- **Slate** (`foreground`; dark `foreground-dark`): body copy and secondary text. Not grey on grey: it is a blue-violet slate that sits warmly on cream.
- **Cream Paper** (`background`; dark `background-dark`): page ground and the translucent header (95%, or 85% with backdrop blur).
- **Linen** (`surface`; dark `surface-dark`): the footer ground and the placeholder fill behind images.
- **Hairline** (`hairline`; dark `hairline-dark`): every rule and border: fact-row dividers, group dividers, chip outlines, submenu panel border, footer dividers.

### Named Rules

**The One Teal Rule.** Teal is the only UI accent hue. Colour in imagery (the building's red and yellow walls, partner logos) is content, never borrowed for UI.

**The Band Is Rare Rule.** A solid teal field appears at most once per page as a panel (the membership call), plus the header's 3px bar and small floating badges. Never alternate teal bands with cream sections.

## Typography

**Display Font:** Lexend (weights 300, 400, 600, 700) with ui-sans-serif fallback
**Body Font:** Source Sans 3 (weights 400, 600, 700) with ui-sans-serif fallback

**Character:** Lexend Light gives large headings an open, friendly, slightly geometric voice that stays readable for older eyes; Source Sans 3 is the plain, sturdy reading face.

### Hierarchy

- **Display** (300, clamp 2.5–4.75rem, 1.04, -0.03em): the page H1 only, balanced. One word may switch to Teal at weight 400.
- **Headline** (300, clamp 2.25–3.25rem, 1.08, -0.025em): every section H2, on cream and on Band alike.
- **Title** (300, 1.875rem, -0.02em): group headings such as Infância and Área Sénior.
- **Title small** (400, 1.25rem, 1.375): card titles; acronyms follow a middle dot in Teal at 300. Fact-row values use Lexend 300 at 1.125–1.25rem; the footer column headings use Lexend 300 at 1.25rem.
- **Body lead** (400, 1.125rem, 1.625): the paragraph under a heading, capped near 28–36rem (max-w-md to max-w-xl), text-pretty.
- **Body** (400, 16px / 26px): everything else. Card details step down to 0.9375rem.
- **Label** (600, 0.75rem, 0.12–0.14em, uppercase): names of data fields (Para quem, Horário, the fact-row terms, Valores).
- **Nav** (Lexend 400, 0.8125rem, 0.12em, uppercase): desktop menu; Contacto and the Menu button use 600. Mobile menu entries switch to Lexend 300 at 1.75rem, sentence case.
- **Button** (600, 0.875rem, 0.08em, uppercase): primary and inverse buttons and the underlined Contacto link.

### Named Rules

**The Light Display Rule.** Headings at 1.875rem and above are Lexend 300. Weight never carries hierarchy at display sizes; size and space do.

**The Label Names Data Rule.** Small uppercase tracked text labels a value that follows it (a dt, a field name, a list name). It never sits above a heading as a kicker or eyebrow.

**The Phone Numbers Are Numbers Rule.** Phone numbers, NIF and other figures use tabular numerals; the hero phone is set in Lexend at 1.25rem.

## Layout

A single centred container (max 1390px) with side gutters of 20px, 32px from 768px, 56px from 1280px, and 0 from 1520px (the gutter stays until the viewport clears the fixed external-links tab). From 1024px content sits on a 12-column grid with 32–40px gaps; below that everything stacks in one column.

- **Hero:** text 5/12, imagery 7/12, filling the first viewport on desktop, closed by a four-cell hairline fact row (2×2 on phones).
- **Section rhythm:** sections are separated by space alone: 112px top padding, 160px from 1024px (96/144px for the first section after the hero). The footer sits 96/144px below the last section.
- **Group layout:** a hairline rule over each group; a 3/12 sticky aside (title, age range, link) beside a 9/12 three-column card grid.
- **Header:** fixed, 76px tall (88px from 1024px), including the 3px teal bar. The page offsets `main` by the header height; anchors scroll with header height plus 16px of padding.
- **Touch targets:** every interactive element has a minimum height of 44px (36px for dense footer lists).

## Elevation & Depth

Flat at rest. Depth comes from tonal layering (cream page, linen footer and image wells, teal band) and from hairlines. Shadows are soft, ink- or teal-tinted, and reserved for things that float or respond.

### Shadow Vocabulary

- **Teal glow** (`0 10px 24px -12px` primary at 70%; hover `0 16px 30px -14px` at 80%): the primary button only.
- **Header lift** (`0 6px 24px -12px rgba(31,32,51,0.18)`; dark black at 70%): appears only after the page scrolls past 8px.
- **Panel float** (`0 18px 40px -18px rgba(31,32,51,0.25)`): the desktop submenu panel.
- **Tile hover** (`0 14px 28px -18px rgba(31,32,51,0.35)`): partner logo tiles on hover, with a 2px lift.
- **Badge float** (`0 20px 40px -20px` band at 70%): the IPSS badge overlapping the facade photo.
- **Cut-out drop** (`drop-shadow 0 30px 40px rgba(31,32,51,0.18)`; dark black at 55%): the isometric building diorama only.

### Named Rules

**The Flat At Rest Rule.** Cards, image wells, chips and sections carry no shadow at rest. A shadow means the thing floats (header on scroll, submenu, badge, diorama) or answers a hover.

## Shapes

Soft, friendly corners scaled to the object's size, and one recurring organic motif.

- **Corners:** buttons 8px; submenu items 10px; submenu panel and partner tiles 14px; card image wells and the IPSS badge 16px; the large facade photo and the membership band 32px; chips, badges, icon chips and dots fully round.
- **Rules:** 1px hairlines for structure; the 3px teal bar on the header is the only heavy line. Link underlines are 1px, thickening to 2px on hover; the Contacto underline is 2px Teal.
- **The ring motif:** a tinted Teal disc (10%) behind cut-out imagery, with a thin (1px, Teal 35%) outline ring offset from it: rotated ellipse in the hero, an offset rounded rectangle (36px corners) behind the facade photo, concentric white rings (20%) and a 6% white disc in the band panel's corner.

## Components

### Buttons

Confident but quiet: one per view, uppercase, never more than two side by side.

- **Shape:** gently rounded (8px), 52px tall, 28px side padding, arrow icon after the label.
- **Primary:** Teal fill, white (dark: near-black) label, Teal glow. Hover lifts 2px and deepens the glow; the arrow nudges in its direction.
- **Inverse:** white fill, Band text, used only on the Band panel; hover lifts 2px.
- **Focus:** the global 3px Teal outline at 2px offset.

### Links

- **Arrow link:** Teal, 600, 1px underline at 4px offset, 2px on hover, trailing arrow that slides 4px on hover. The standard way to point onward ("Conhecer a instituição", "Ver projetos e parcerias"). A secondary variant uses Ink and turns Teal on hover.
- **Caps underline link:** Ink, button typography, 2px Teal underline at 0.5em offset; the quiet partner of the primary button ("Contacto").
- **Plain list link:** Slate, turns Teal on hover (footer lists, phone numbers).

### Chips

- **Value chip:** 1px hairline outline, fully round, Ink text at 0.875rem, 6px by 14px. Static labels, not filters.
- **Enrolment badge:** Cream at 92% with backdrop blur, fully round, Ink 0.75rem 600, pinned 12px inside the top-left of a card image.

### Cards / Containers

- **Response card:** no frame. A 4:3 image well (Linen, 16px corners) that scales to 1.04 on hover over 700ms, then a small title, a two-entry definition list (Para quem, Horário) and a "Saber mais" Teal arrow pinned to the bottom. The whole card is one link; focus draws a 3px Teal outline around the card at 4px offset.
- **Fact row:** a hairline-topped definition list; cells divided by vertical hairlines on desktop; label above, Lexend Light value below.
- **Band panel:** the membership call. Band fill, 32px corners, 48–80px padding, headline and lead in white, inverse button aligned right on desktop, ring motif in the top-right corner.
- **Partner tile:** white tile (dark: warm off-white so logos stay legible), 14px corners, hairline outline, logo contained, 96/112px tall, six per row on desktop.

### Navigation

- **Logo lockup:** the tower-and-tree mark (`public/images/logo/logo-mark.png`, a 4× alpha mask with thickened strokes, drawn through the `logo-mark` utility so it takes the Teal accent in both themes) at 48px / 56px tall, beside the name set live in Lexend SemiBold uppercase on two lines ("Centro Social da Freguesia" / "de Casal Comba"). Never render the raster `logo.png` lockup at header size; its baked-in text is illegible there. The mark is 40px tall below 640px; the name drops to 0.625rem below 400px and is hidden below 340px, leaving only the mark.
- **Breakpoint:** the full nav shows from 1280px (`xl`); below that the Menu button takes over. Nav tracking is 0.08em at `xl` and 0.12em from `2xl`.
- **Desktop:** logo left; centred uppercase Lexend entries separated by small Teal dots (60%); Contacto set apart on the right with a 2px Teal underline and an up-right arrow; the theme toggle (sun/moon icon, Ink, Teal on hover) at the far right. Active entry turns Teal. Dropdowns open on hover, focus or click into a cream panel with a hairline border, 14px corners and the panel float shadow; items are sentence case with a Teal 8% hover fill.
- **Header surface:** fixed, translucent Cream with backdrop blur, 3px Band bar along the top, header lift shadow after scroll.
- **Mobile:** a "Menu"/"Fechar" text button (icon only below 640px, where the header is tight) with a two-line icon that morphs into a cross. The menu opens as a full-height Cream sheet below the header: large Lexend Light entries divided by hairlines, accordion submenus, and the address at the bottom. Escape closes it and returns focus.

### Footer

Linen ground. Opens with the e-mail address set as a large Lexend Light link (the only place the e-mail appears) and the small logo behind a vertical hairline; then a hairline-topped four-column grid (Onde Estamos, Contactos, Navegação, Ligações) with Lexend Light 1.25rem headings; closes with a hairline row for copyright and NIF.

### Inner Pages

Every page below the home shares the same parts (`src/components/page/`), so the site reads as one document.

- **Page hero** (`PageHero`): breadcrumb trail (Início › parent › current, current page in Ink 600), then a Lexend Light H1 at `clamp(2.5rem, 5.4vw, 4.5rem)`. Two forms. With a photo: text 6/12 beside a 4:3 photo with 32px corners and the offset outline ring (A Instituição). Text only: H1 on 7/12 with the intro on 5/12 aligned to its baseline, a faint 1px Teal ring off the top-right corner, and an optional full-width row below (response index, document filters, 404 actions). Stock photos are not used as heroes.
- **Section heading** (`SectionHeading`): H2 on the left half, lead and optional arrow link on the right, aligned to the bottom; the same pattern as the home sections.
- **Response page** (`ResponsesPage`, Infância and Área Sénior): text hero with a numbered three-column index of the responses (anchor links, hairline dividers, stacked on phones); one section per response with a hairline rule, a 5/12 sticky 4:3 photo (sides alternate) and a 6/12 column holding the name with Teal acronym, the objective as a lead, a Para quem / Horário definition list, and the services as value chips. Extras sit at the end of a response (the CATL enrolment panel: Linen, 16px corners, primary and outline buttons opening the document dialogs). Then "Os nossos espaços", a five-photo mosaic (one 2×2 tile with 32px corners, four 4:3 tiles), and a Band panel pointing to Contacto.
- **Editorial list:** hairline-separated rows with a small Teal two-digit index, a Lexend Light title and body copy (Valores); or a large title, description and trailing arrow as one link (Organização e contas).
- **Board card:** Linen panel, 32px corners, role labels in 0.75rem 600 uppercase over names (Órgãos Sociais).
- **Document list:** a sticky 4/12 group title and description beside hairline rows with a Teal-tinted file icon chip, Lexend title and up-right arrow; each group is an anchor (`#gerais`, `#contas`, `#projetos`). Filter pills in the hero jump to the groups.
- **Legacy links:** old `?tab=N` and `?section=N` URLs scroll to the matching anchor (`LegacyAnchor`).

### Hero Diorama (signature)

The cut-out isometric illustration of the building sits over the tinted Teal disc and its offset outline ring, with the cut-out drop shadow. It is the institution's portrait: reuse the building, not stock imagery, when a page needs a hero image.

### Motion

- **Rise in:** 0.9s, `cubic-bezier(0.16, 1, 0.3, 1)`, from 14px below, 6px blur and transparent. Plays once on load for hero elements, staggered by roughly 100ms (0, 120, 150, 220, 320ms); the diorama takes 1.2s.
- **Hover:** 300ms for colour, lift and arrow nudges; 700ms for image zoom with the same curve.
- **Reduced motion:** every animation and transition collapses to near-zero, and Motion components respect the user setting.

## Do's and Don'ts

### Do:

- **Do** keep Teal as the only UI accent and use the brighter dark-mode Teal on dark grounds.
- **Do** set every heading of 1.875rem and above in Lexend 300, with negative tracking.
- **Do** separate sections with space (112/160px) and separate items with 1px hairlines.
- **Do** use the arrow link for onward navigation and keep to one primary button per view.
- **Do** give every interactive element a 44px minimum target and the 3px Teal focus ring.
- **Do** use the building (the facade photo or the isometric diorama) as the page's imagery anchor.
- **Do** design both themes: every colour above has a dark counterpart.

### Don't:

- **Don't** bring back the dark full-bleed video hero with an overlaid slogan, or alternating image/text feature blocks.
- **Don't** introduce a second accent hue, or pull UI colours from photographs and logos.
- **Don't** put kickers or eyebrows above headings; uppercase labels name data only.
- **Don't** wrap content in bordered, shadowed cards; cards are frameless and flat at rest.
- **Don't** use bold display weights for large headings.
- **Don't** use the legacy tokens kept for unmigrated pages (the solid-N shadows, black/blacksection/stroke/alabaster/hoverdark colours, chart and sidebar palettes) in new work.
