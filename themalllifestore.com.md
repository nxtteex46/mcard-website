# Design Map

## Spacing Scale
- Base unit: 5px
- Observed values: 15px (heading margin-bottom), 40px (list gap), 45px (footer padding), ~80–120px (section vertical padding)

## Font Hierarchy
- Hero billboard: 160px / 700 / DBAiry_Std (branch names)
- Section heading: 96px / 700 / DBAiry_Std, line-height 96px, uppercase, centered
- Card title: 20px / 400 / GTFlexa_Ext
- Body: 19px / 500 / GTFlexa_Ext, line-height 22.8px
- Nav label: 16px / 400 / GTFlexa_Ext, uppercase
- Deliberate cliff: nothing between 20px and 96px

## Color Palette
- `#000000` — page background (dominant ground)
- `#FFFFFF` — inverted section background + text on dark
- `#FF0000` — brand accent (logo, display headings, marquee ONLY)
- `#1E1E1E` — dark surface (cards, pills)
- `#DADADA` — light pill surface on white sections
- `#393939` — borders on dark
- `#C6C6C6` — secondary text on dark
- `#919191` — muted footer text
- All neutrals pure gray, no hue tint

## Image Ratios
- Hero carousel: ~21:9 full-bleed, edge-to-edge
- Promo cards: 1:1, 2-up grid
- Trend cards: 3:4 portrait, 4-up row
- Category thumbnails: exactly 1:1 (375×374)

## Component Tokens
- Radius: 20px (cards/banners), 14px (dropdown pills), 5px (small controls), 50% (icon circles)
- Shadows: none — zero across the page
- Grid: no max-width container, full-bleed; header split `200px 970px 200px` around centered logo; content 2-up / 4-up card rows with dot pagination
- Motion: hover `transform 0.4s ease-in-out`; carousel/marquee `0.9s cubic-bezier(0.83, 0, 0.17, 1)`

---

# Taste DNA

### Type Is the Billboard, Not the Heading
- **Trigger**: When the designers needed section headings for a long scrolling homepage
- **Decision**: A two-tier cliff — 96–160px display words against 16–20px everything-else — over a graduated 5-step editorial scale
- **Reason**: A mall visitor sees signs across an atrium, not document hierarchies; one giant word per section orients instantly while all detail stays quiet
- **Evidence**: h1 160px/700 DBAiry_Std; h2 96px; next size down is 20px — a ~5× jump

### Red Speaks Only as Brand, Never as Button
- **Trigger**: When one loud accent (#FF0000) was available for the whole UI
- **Decision**: Red restricted to logo, giant headings, and marquee; every interactive control stays neutral (#1E1E1E / #DADADA pills) — over conventional red CTA buttons
- **Reason**: If red marked actions it would stop meaning "The Mall"; scarcity keeps the accent a voice, and users find actions by position and contrast
- **Evidence**: button/pill backgrounds carry no red; red appears only in display type and the logo

### Scene Cuts Instead of Page Flow
- **Trigger**: When separating six different content modules (events, directory, trends, membership)
- **Decision**: Hard full-width black↔white ground inversions with zero gap — over a continuous background with whitespace or divider rules
- **Reason**: Each module becomes a self-contained poster; scrolling feels like walking between differently-lit zones of a store rather than reading a document
- **Evidence**: no section gaps detected; grounds alternate #000 → #FFF → #000 → #FFF → #000 down the page

### Photography Carries All Depth
- **Trigger**: When cards, banners, and tiles needed visual separation
- **Decision**: Zero shadows and flat color planes — depth lives only inside the photographs — over the card-shadow/gradient stack typical of retail and loyalty sites
- **Reason**: Shadowed chrome competes with imagery; on a black ground a bright photo already floats, so the UI disappears and merchandise is the only dimensional thing on screen
- **Evidence**: 0 perceivable box-shadows across 8000 sampled elements; 20px radius is the sole card treatment; all grays pure and untinted
