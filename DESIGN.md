---
name: Ali Domingo
description: A playful digital scrapbook for a business mind and creative heart.
colors:
  ink: "#65263d"
  ink-deep: "#4b192c"
  body: "#614750"
  muted: "#795f69"
  page: "#fffaf7"
  blush: "#f5e7e9"
  rose: "#edc8d1"
  lavender: "#e8e1ef"
  butter: "#f5e6a9"
  rule: "#dbc7ce"
  print-paper: "#fffcf9"
  portrait-ground: "#d7c6dc"
  light-body: "#ecd5dd"
  dark-rule: "#9e6d7e"
  focus: "#b34668"
  paburrito: "#f5be4f"
  advocacy: "#d6e0ca"
  kumu: "#bddceb"
  cap: "#f0c2d8"
typography:
  display:
    fontFamily: "'Bricolage Grotesque Variable', sans-serif"
    fontSize: "clamp(3.5rem, 6.7vw, 6rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-.035em"
  headline:
    fontFamily: "'Bricolage Grotesque Variable', sans-serif"
    fontSize: "clamp(2.6rem, 4.3vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-.035em"
  title:
    fontFamily: "'Bricolage Grotesque Variable', sans-serif"
    fontSize: "clamp(1.35rem, 2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-.035em"
  body:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 550
    lineHeight: 1.75
  label:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.5
  serif-accent:
    fontFamily: "'Bodoni Moda Variable', Georgia, serif"
    fontWeight: 500
rounded:
  small: "8px"
  medium: "14px"
  tag: "6px"
  filter: "30px"
  circle: "50%"
spacing:
  8: "8px"
  10: "10px"
  12: "12px"
  14: "14px"
  16: "16px"
  18: "18px"
  20: "20px"
  24: "24px"
  25: "25px"
  30: "30px"
  35: "35px"
  40: "40px"
  section: "104px"
  section-tablet: "76px"
  section-mobile: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    typography: "{typography.label}"
    rounded: "{rounded.small}"
    padding: "14px 23px"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.small}"
    padding: "14px 23px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
  floating-navigation:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.ink}"
    rounded: "{rounded.medium}"
    padding: "10px 12px 10px 26px"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    rounded: "{rounded.filter}"
    padding: "10px 16px"
  filter-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.filter}"
    padding: "10px 16px"
  tool-tag:
    backgroundColor: "{colors.blush}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "6px 13px"
  project-preview:
    rounded: "{rounded.medium}"
  experience-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "24px 0"
    width: "100%"
  scrapbook-note:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    padding: "20px"
    width: "210px"
---

# Design System: Ali Domingo

## Overview

**Creative North Star: "Playful Digital Scrapbook"**

The portfolio pairs bold burgundy typography with blush paper, a personal portrait, and authentic creative work. Tilted prints, italic notes, and a floating lavender navigation give the interface the feeling of a carefully assembled scrapbook. Its professional content remains easy to read and browse.

Large headings and spacious sections establish hierarchy; compact controls and small captions keep the artwork prominent. The palette supports Ali's own work without recoloring it. This records the implemented React interface in `src/App.jsx`, `src/styles.css`, and `src/fonts.css`; product facts and asset provenance remain in their existing sources.

The established North Star and descriptive color names are retained for this refresh. Values are extracted from the current source; the saved desktop and mobile captures in `.impeccable/review` provide visual context, not a new browser verification. Named frontmatter entries describe implemented values; only the custom properties actually declared in `src/styles.css` are available as live CSS variables. Sidecar tonal ramps are generated preview aids, not additional production colors.

**Key Characteristics:**

- Burgundy type on warm paper and soft pink surfaces.
- Bold grotesque headings with expressive italic serif accents.
- Layered real artwork, portrait prints, and gently tilted notes.
- Floating navigation, staggered project collections, and clear disclosure controls.
- Responsive composition and reduced-motion support.

## Colors

The palette combines warm burgundy with soft paper colors; artwork retains its original color character. The frontmatter is the normative color inventory.

### Primary

- **Burgundy Ink** (`ink`): headings, navigation text, selected controls, primary actions, and the burgundy About surface.
- **Deep Burgundy** (`ink-deep`): hover fill for primary and navigation contact actions.
- **Rose Focus** (`focus`): the visible keyboard focus outline.

### Secondary

- **Soft Blush** (`blush`): introductory paper, gallery frames and light text on the About surface.
- **Dusty Rose** (`rose`): the contact section's full-width surface.
- **Soft Lavender** (`lavender`): floating navigation and its mobile menu.
- **Portrait Lavender** (`portrait-ground`): the photo ground behind the graduation portrait; distinct from navigation lavender.
- **Butter Note** (`butter`): the personal scrapbook note.

### Tertiary

- **PaBurrito Yellow**, **Advocacy Sage**, **Kumu Blue**, and **CAP Pink** (`paburrito`, `advocacy`, `kumu`, `cap`): collection-specific artwork preview grounds. These identify the existing collections rather than interchangeable UI states.

### Neutral

- **Warm Page** (`page`): the overall canvas and reversed primary-action text.
- **Print Paper** (`print-paper`): the portrait and artwork print borders.
- **Warm Body** (`body`): descriptive copy and secondary links.
- **Muted Mauve** (`muted`): dates, captions, and supporting metadata.
- **Pale Burgundy Rule** (`rule`): separators in the résumé and project context.
- **Light Rose Copy** (`light-body`): supporting paragraphs on the dark About surface.
- **Dark-Surface Mauve Rule** (`dark-rule`): a retained palette reference; the About notebook now uses Pale Burgundy Rule separators on Warm Page.

**The Artwork Color Rule.** Preserve original artwork colors; place each collection on its implemented supporting ground.

## Typography

**Display Font:** Bricolage Grotesque Variable, with sans-serif fallback.

**Body Font:** Manrope Variable, with sans-serif fallback.

**Accent Font:** Bodoni Moda Variable, with Georgia and serif fallbacks. Its italic face supplies the expressive accents, notes, captions, and wordmark. Fonts are self-hosted with `font-display: swap`; only the used Manrope normal, Bricolage normal, and Bodoni italic Latin variable assets load. The root uses `100%`, and all type sizes use rem/em or fluid rem-based clamps to respect browser font preferences.

### Hierarchy

- **Display:** the frontmatter's display role is the base h1 treatment. The introductory name tightens its first line to `.98`; its serif surname is `1.05em` with `1.1` line-height. Project titles use `clamp(3rem, 6vw, 5.5rem)`.
- **Headline:** section headings use the headline role, with local responsive sizes for the résumé and contact sections.
- **Title:** project collection titles use the title role. Experience organizations use display type at `1.5rem`, weight `650`, `1.3` line-height, and `-.02em` tracking; compact and mobile views use `1.375rem`. Project-story subheads use `1.75rem` (`1.5rem` on mobile).
- **Body:** the inherited body role supplies the base. Reading copy uses `--text-body: 1.125rem` (18px at default settings), with `1.75` line-height. Introductory, About, and contact copy use `--text-lead: clamp(1.0625rem, 1.2vw, 1.125rem)` (17–18px). The introduction is constrained to `50ch` (up to `58ch` on tablet), About copy to `48ch`, experience descriptions to `68ch`, and project-story paragraphs to `65ch`. Reading copy inherits `--weight-reading: 550` across descriptions, project captions, metadata, and footer details. About introduction copy preserves its approved 500 weight with `.005em` tracking on the dark surface. Headings and actions retain their stronger weights.
- **Label:** action text uses the label role. Navigation and actions use `--text-control: 1rem` (16px), with navigation weight `600` and action weight `650`. Filters, dates, artwork captions, and footer details use `--text-meta: 1rem` (16px). These roles retain their size at every breakpoint; wrap or stack the layout instead of shrinking text.

**The Two Voices Rule.** Use Bricolage Grotesque for structural headings and Bodoni Moda italic for their expressive accents; keep explanatory copy in Manrope.

## Layout

The main content container is `min(1192px, calc(100% - 112px))`, centered. Section padding is the frontmatter's `section` spacing. The floating header is capped at `1100px`, positioned `24px` from the top, and remains above the page. Desktop anchor scrolling reserves `130px` for it.

The introduction uses two equal columns. Selected work uses two columns with `44px` row and `35px` column gaps; even cards begin `65px` lower. About uses `1.15fr 1fr` with a `100px` gap. The résumé uses `.85fr 1.55fr` with a `90px` gap. Project stories and galleries use two columns, while context uses three.

At `1100px` and below, outer gutters become `40px` and major gaps tighten. At `800px`, gutters become `24px`, section padding becomes `76px`, and the introduction, résumé columns, section introduction, and contact invitation stack; the project grid remains two columns and its stagger reduces to `45px`. At `700px`, gutters become `20px`, section padding becomes `64px`, navigation collapses into a toggled menu, and work, About, résumé, skills, project context, stories, and galleries use one column. Staggering is removed from project cards. Mobile anchor scrolling reserves `104px`. These maximum-width rules are inclusive and cascade in that order.

The scrapbook retains a bounded, positioned composition as it shrinks: desktop height is `510px`, compact height at `1100px` and below is `470px`, tablet height at `800px` and below is `480px`, and mobile height is `400px` with a `350px` preferred width. The note narrows from `210px` to `190px` at the compact breakpoint and `176px` on mobile, where its padding is `16px`. Wide screens at `1440px` and above increase the hero's top padding to `160px` and column gap to `50px`.

## Elevation & Depth

Depth comes from soft print shadows, layered artwork, slight rotations, and changes in paper color. Informational sections and résumé rows stay flat. The header has a restrained floating shadow; no hard offset shadow is part of the system.

### Shadow Vocabulary

- **Print:** `0 12px 28px -12px rgb(75 25 44 / 26%)`, shared by the portrait, artwork prints, note, and project preview images.
- **Floating navigation:** `0 7px 24px -15px rgb(75 25 44 / 30%)`.
- **Mobile menu:** `0 12px 24px -14px rgb(75 25 44 / 30%)`.

Print settling uses `1100ms`; scrapbook spreading uses `650ms`, project image movement uses `700ms`, and primary action movement uses `240ms`. The shared easing is `cubic-bezier(.16, 1, .3, 1)`. Color transitions generally use `180ms`; disclosure icons rotate over `220ms`. Reduced-motion preferences remove animation and transitions and reset scrapbook spread translation and project hover translation. Static print rotations remain. The implementation still applies some immediate state transforms, including the primary-action lift and keyboard-focused project image transform; do not describe reduced motion as removing every transform.

**The Paper Depth Rule.** Reserve the print shadow and tilted layering for scrapbook media; keep informational content separated by spacing, tone, and fine rules.

## Shapes

Controls use the small radius, while navigation, collection previews, and gallery frames use the medium radius. Tool tags use the tag radius; category filters use the filter radius. The preview's open indicator is circular. These rounded UI surfaces sit alongside square-cornered print paper and notes.

The artwork preview clips its layers within a rounded frame. Actual gallery artwork uses `object-fit: contain`, preserving its proportions. Thin separators organize experience and context without enclosing every item in a card. The portrait and prints rotate independently; inline SVG arrows, stars, copy, download, plus, menu, and close icons use a consistent stroked vocabulary.

## Components

### Buttons

Primary actions pair Burgundy Ink with Warm Page text, using the small radius and frontmatter padding. The minimum height is `54px`, with a `24px` icon gap. Hover deepens the fill and raises the action `2px`. Outline actions add a `1px` Burgundy Ink border; hover fills them with Burgundy Ink and reverses their text. Text links use a `44px` minimum height and underline on hover.

All links and buttons receive a `3px` Rose Focus outline offset by `5px` when keyboard focused. Mobile hero and résumé actions use `50px` minimum heights. The skip link appears on focus and moves focus to the content without changing the current project hash. Project headings receive programmatic focus on navigation and explicitly suppress their own outline; this exception does not apply to interactive controls. No input or form component is implemented.

### Filters

Category filters are button pills with `44px` minimum height; their selected state reverses ink and page colors. Unselected hover adds a blush ground. Selection is represented with `aria-pressed` and collection count feedback is live. At mobile width, filters use `42px` minimum height, retain their 16px labels, and wrap with 6px gaps.

### Navigation

The lavender floating header contains an italic wordmark, section links, and a burgundy contact action. Section links use a small rotated-square marker on hover and for the current section. Active state follows reading position and reports `aria-current`; project pages retain Work as current. At mobile width, a `44px` menu button controls a vertical lavender menu with `aria-expanded` and `aria-controls`. Escape and navigation-link activation close that menu. The header moves from `24px` top offset to `18px` at tablet width and `14px` on mobile; its mobile minimum height is `62px`.

### Project collections and gallery

Each collection is one linked card containing a colored artwork preview, title, category, descriptive line, and arrow. Cards have no enclosing border or independent card shadow. Hover and keyboard focus raise preview images by `6px`, rotate them `-2deg`, and reverse the circular open indicator. Preview media is presentational because the card itself carries the title and action.

The PaBurrito collection thumbnail gives its three images equal 36% widths, with staggered centers at 42%, 44%, and 62% of the preview height and left offsets of 5%, 32%, and 59%. Rotations of −8°/3°/8° and successive stacking layers create an overlapping scrapbook collage. Each picture retains a substantial visible area, with the logo and campaign headlines readable, and stays within the preview frame. These rules are scoped to the collection card; the project-page hero retains its existing composition.

Project galleries use blush rounded frames with `30px` padding, changing to `18px` on mobile. Original images remain contained and can open individually. A final unpaired gallery item spans the desktop grid with a `650px` cap. Project pages provide a return link and a next-collection link.

### Experience disclosure

Two category buttons select work experience or leadership; only the selected category has the ink underline, ink text, and bold weight. Their selection is exposed with `aria-pressed`. Each résumé row is a full-width transparent disclosure button, pairing organization and role with dates and a plus icon. Rows use fine bottom rules and frontmatter padding. Expansion rotates the plus `45deg`, reveals descriptive copy, and exposes `aria-expanded` / `aria-controls`. The open row has a soft blush highlight with the medium radius, inset 8px vertically and extended 16px beyond each content edge. It sits behind the heading and description without changing their alignment or layout. The highlight follows the same open state in both Work experience and Leadership and disappears on collapse. At 700px and below, dates sit beneath the role, with the disclosure icon in a separate right-hand column. Dates retain `1.5` line-height. At most one row is open, and it can be collapsed. Changing category opens its first entry. The sidecar uses native `details`/`summary` for a standalone preview; the application uses React-controlled buttons.

### Creative toolkit

The toolkit is a named section at `#toolkit` within the résumé. Its soft blush surface supports a restrained burgundy heading, an italic Bodoni accent, and a small star. The heading uses `clamp(2rem, 3vw, 2.75rem)`, with a 32–40px mobile range. Padding is 36px on desktop, 32px on tablet, and 28px by 20px on mobile. The tools sit directly on the section background; lavender is confined to compact 40px icon badges.

“What I do” keeps the seven source skills in a vertical list, using 18px Manrope (550), with tool names at 18px and weight 600, illustrated 36px markers, and pale separators. Each marker carries a distinct 22px local SVG for poster design, social content, editing, management, planning, records, or AI tools. Butter, lavender, and rose grounds alternate behind the burgundy strokes. “What I work with” retains all nine source tools with 24px local SVG icons and 18px semibold names, arranged in three columns on desktop and two on mobile. Section subheads use 20px Bricolage. The two main columns stack at 800px. Preserve the factual labels and the original strengths sentence; do not add proficiency levels or claims. Burgundy on blush has 9.2:1 contrast, body copy on blush has 6.9:1, and burgundy on lavender has 8.7:1 (rounded).

The toolkit has a single paper-and-ink entrance: the italic accent gains a drawn curved underline over 650ms, the star makes a brief 700ms turn, and the tool badges settle from alternating 7° angles over 520ms with 30ms spacing (760ms total). The heading and tool grid each begin when visible and replay after a full departure, keeping the stacked mobile tools from firing with the heading. Content is visible before JavaScript and throughout the sequence; entry and departure observers stay active for replay and disconnect on unmount. Fine-pointer hover inks a badge burgundy and gently tilts it, while skill markers gently turn and change to warm paper. Touch press uses the same ink feedback. These remain informational list items without extra tab stops. Reduced motion leaves the underline and content static, removes the tool tilt and skill-marker movement, and retains a short 120ms color response. There are no looping effects or added dependencies.

### Scroll entrances and About notebook

Lower content arrives as it enters the viewport and replays on subsequent visits: artwork and gallery prints settle from a small alternating angle over 700ms; reading groups, résumé columns, and contact content arrive with a quieter 24px movement and 600ms opacity transition. The About notebook is the focal composition. It sits on warm paper at a 2° angle, held by a pink tape detail, with lavender, butter, and rose initial stamps for the original Aspirations, Leadership, and Ideas copy. Its rows arrive in a bounded 780ms sequence. A heart accent and a drawn double underline carry the creative-heart phrase. The original biography and links are preserved.

The shared Reveal component only queues offscreen content, observes each composition independently, and disconnects on unmount. Entry begins 32px inside the viewport; a separate departure observer resets the cue only after it is 96px outside the viewport, preventing edge flicker. Focused content stays visible, and leaving keyboard focus outside the viewport re-arms it. Direct anchor visits reveal their destination, and keyboard focus makes queued content visible immediately. No scroll-event handlers, looping effects, or motion dependencies are added. Reduced motion keeps content fully visible and skips entrances; changing the preference while on the page clears queued states. Notebook padding and stamp spacing adapt down to 320px. The notebook is a single paper composition, with fine ruled rows rather than separate cards.

### Background papers and reading scale

The background heading follows the About heading's Bricolage hierarchy, with a stronger 600-weight Bodoni accent, a drawn double underline, and a brief star turn on entry. Education is a single lavender paper note at −2°, carrying a burgundy paperclip, graduation glyph, 22px school name, 18px degree, and 16px semibold dates and GWA. The source facts remain intact. Each experience entry enters independently on a fine connected timeline; a filled dot marks the expanded entry, with a short 350ms description entrance. Mobile dates remain beneath the role, and a 24px icon column contains the rotated disclosure glyph.

The site-wide reading baseline is 18px Manrope at weight 550 with 1.75 leading. Controls, dates, and metadata are 16px; controls and dates use 600–650 where needed for scanability. Experience organizations are 24px/650 on desktop and 22px on compact and mobile views. Project collection headings are 24–30px, with a 26px mobile setting. Tool names are 18px/600. The approved About introduction retains its 17–18px/500 copy and its existing 600-weight heading. Fonts stay self-hosted with the same three variable assets and swap behavior; no new font requests or animation dependencies are introduced.

### Scrapbook prints and note

The hero introduction retains its clipped 700ms name reveal and bounded 800ms copy sequence. Four independent pendulums hang from top anchors on a curved burgundy cord: Ali's portrait, two linked artwork prints, and the butter-yellow note. Taut strings terminate at the clips. The physics follows each anchor and actual string length rather than pulling the keepsake back to an x/y collage slot. Vertical dragging or up/down arrow keys adjusts string length, and the new length stays after release. Horizontal release produces a damped gravity swing. Escape or Home restores the starting lengths and angles; leaving the viewport settles motion while preserving adjusted lengths.

Mobile uses a separate portrait-first composition. The 64%-width portrait and its caption have an unobstructed upper tier, the two 42%-width artwork prints begin 36px and 60px beneath the portrait, and the note hangs below both prints. All strings still originate at the top cord. The stage height follows the actual paper heights, so nothing is squeezed into the former 400px collage. Static paper angles are softened to −3°/1.2°/3°/−1.2° on mobile. Desktop uses the 44%-width portrait between two 26%-width prints, with the note beneath, keeping the face clear. The portrait photo ground is 220px on mobile and 300px on desktop. Real artwork, captions, and note copy remain unchanged.

Mouse users can move the paper or its clip. Touch users drag the 44px clips while the pictures retain normal page scrolling and project taps. A 5px movement threshold distinguishes clicks from drags before pointer capture; only a completed drag suppresses its ensuing pointer click. Named clip buttons support arrow keys and shared instructions. The active or focused keepsake comes forward. The visible hint reads “Drag a clip. Find its swing.”

Motion uses short fixed integration steps and angular bounds, with requestAnimationFrame only while moving. Longer strings swing more slowly. Idle, offscreen, and hidden views stop animating; entry gives a small initial sway. Real geometry changes remeasure the layout, while the stage's own height updates do not erase adjusted strings. Reduced motion retains direct movement and string-length changes while omitting the release swing. Pointer cancellation, lost capture, window blur, and unmount clean up dragging. No new dependencies or generated assets are used.

Six motion and layout tests cover fixed-length arcs, gravity settling, string-length-dependent speed, adjusted length retention, slow-frame bounds, clear mobile portrait tiers, and string attachment. Browser checks include desktop and 390px/320px layouts, pointer dragging with retained height, reset, and artwork navigation.

### Contact actions

The contact area is a compact two-column closing invitation: heading and supporting copy stay together on the left; the email action, linked address with copy control, and social actions form one aligned group on the right. The headline remains 32–48px at the original 600 weight with a 500-weight italic accent. The action group is capped at 440px, with 12px gaps. Desktop top padding stays 48px, reducing to 32px on mobile; the columns stack below 700px. The footer rule separates this invitation from the page credits.

LinkedIn and Call Me are equal-width buttons with lavender and butter-yellow fills, a thin burgundy border, 16px/650 labels, and 48px minimum targets. Local LinkedIn and phone glyphs identify each action; directional arrows reinforce the links. Hover and keyboard focus reverse the colors to burgundy and warm paper. Fine-pointer hover nudges the arrow, while a brief stagger introduces the buttons on entry. The italic headline draws a double underline. All entrances replay through the shared reveal controller and skip movement for reduced motion. At 360px and below, arrows are omitted and email uses 16px so the address and button labels fit cleanly. Existing destinations and copy feedback are preserved.

The rose contact surface combines a large invitation, primary email action, linked email address, copy button, and LinkedIn and phone links. The copy button has a `44px` square target and visible `role="status"` feedback for success or failure, cleared after `5000ms`. Copy feedback occupies its own grid row so longer messages can increase the layout height. Contact remains a set of direct actions; the implementation has no form.

## Do's and Don'ts

### Do:

- **Do** preserve original artwork colors and aspect ratios in project galleries.
- **Do** use burgundy, soft pink paper, and lavender navigation as the interface's recurring palette.
- **Do** pair bold grotesque headings with italic serif accents and readable Manrope descriptions.
- **Do** give hover effects equivalent keyboard focus treatment and honor reduced-motion preferences.
- **Do** stack the content and remove project staggering at the implemented mobile breakpoint.

### Don't:

- **Don't** replace Ali's authentic artwork or portrait with generic imagery.
- **Don't** use print shadows on every informational row or content region.
- **Don't** use the project collection colors as arbitrary replacements for selected-control colors.
- **Don't** conceal action labels or selection state behind decorative movement.
