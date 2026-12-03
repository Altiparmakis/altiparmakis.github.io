---
name: The Record
description: A personal portfolio set as a single record form, with read-only fields, related lists and a journal.
colors:
  canvas: "#f1f3f5"
  sheet: "#fdfdfe"
  well: "#f5f7f9"
  line: "#dfe2e6"
  line-strong: "#d0d4d8"
  ink: "#181c21"
  ink-2: "#555a61"
  ink-3: "#696e74"
  shell: "#14171d"
  shell-field: "#24282e"
  shell-line: "#2e333a"
  shell-ink: "#e6e8eb"
  shell-ink-2: "#a4a8ae"
  accent: "#ef6020"
  accent-hover: "#dd5316"
  accent-ink: "#b84006"
  accent-wash: "#ffebde"
  on-accent: "#1e130f"
  state-active: "#13733a"
  state-active-wash: "#e6f4eb"
  state-progress: "#1f62c8"
  state-always: "#0b766f"
  state-closed: "#666b71"
  canvas-dark: "#0c0f12"
  sheet-dark: "#14171b"
  well-dark: "#1b1e22"
  line-dark: "#282b30"
  line-strong-dark: "#353a3f"
  ink-dark: "#e9ebee"
  ink-2-dark: "#aeb3b9"
  ink-3-dark: "#94999e"
  shell-darkmode: "#050709"
  shell-field-darkmode: "#14171c"
  shell-line-darkmode: "#1f2328"
  shell-ink-2-darkmode: "#a0a5ab"
  accent-dark: "#fd7933"
  accent-hover-dark: "#ff8f4c"
  accent-ink-dark: "#fe9652"
  accent-wash-dark: "#442415"
  on-accent-dark: "#190f0b"
  state-active-dark: "#46c97a"
  state-active-wash-dark: "#163223"
  state-progress-dark: "#72a9ff"
  state-always-dark: "#3cc4b4"
  state-closed-dark: "#8f959b"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.1rem + 2.5vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  cell:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
  action:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
  mono:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
    fontFeature: "\"tnum\" 1"
  meta:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 450
    lineHeight: 1.4
  key:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "32px"
    typography: "{typography.action}"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "32px"
    typography: "{typography.action}"
  button-secondary-hover:
    backgroundColor: "{colors.well}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "32px"
    typography: "{typography.action}"
  button-touch:
    height: "44px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    size: "32px"
  icon-button-hover:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
  icon-button-touch:
    size: "40px"
  field-readonly:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "9px 36px 9px 11px"
    height: "40px"
    typography: "{typography.body}"
  state-pill-active:
    backgroundColor: "{colors.state-active-wash}"
    textColor: "{colors.state-active}"
    rounded: "{rounded.pill}"
    padding: "0 11px 0 9px"
    height: "26px"
    typography: "{typography.action}"
  chip:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "24px"
    typography: "{typography.label}"
  keycap:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "0 5px"
    height: "20px"
    typography: "{typography.key}"
  shell-search:
    backgroundColor: "{colors.shell-field}"
    textColor: "{colors.shell-ink-2}"
    rounded: "{rounded.md}"
    height: "32px"
  list-header:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink-2}"
    padding: "0 12px"
    height: "36px"
  list-row:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    padding: "6px 12px"
    height: "48px"
    typography: "{typography.cell}"
  list-row-hover:
    backgroundColor: "{colors.well}"
  journal-entry:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.md}"
    padding: "5px 8px 7px"
    typography: "{typography.mono}"
  journal-entry-hover:
    backgroundColor: "{colors.well}"
  record-bar:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "52px"
  preview-panel:
    backgroundColor: "{colors.sheet}"
    width: "600px"
  shot-tag:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.shell-ink}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
    height: "24px"
  palette:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.lg}"
    width: "560px"
  palette-item-active:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "40px"
  tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.sm}"
    padding: "4px 7px"
    typography: "{typography.meta}"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "9px 14px 9px 12px"
---

<!-- Written before the first build from the committed direction, then refreshed from the shipped code (styles.css, app.js). -->

# Design System: The Record

## Overview

**Creative North Star: "The Record"**

The whole site is one record opened in a workspace: a number, a state, locked fields, related lists and a journal of what changed. The interface language is borrowed from enterprise record forms and kept honest: every control is a real control, every label names a real value, and nothing on the page is decoration pretending to be data. Platform people read the grammar in two seconds; everyone else sees a calm, exact page with one warm signal in it.

Density sits between a workspace and a reading page: compact labels, generous separation between groups, values large enough to read without leaning in. The tone is dry. Humour lives in the format (a hobby with the state `Always On`), never in decoration.

The system rejects the portfolio defaults it replaces: hero headlines, skills grids, project cards, gradient blobs, eyebrow labels and fake metrics. It also refuses to impersonate the platform it quotes: no vendor logo, wordmark, product names or vendor theme colours.

**Key Characteristics:**
- One sheet, hairline borders, grey read-only wells with a small lock.
- Graphite neutrals in both themes; a single signal orange for the one action, the selected tab and focus.
- State colours that carry meaning (green on, blue in progress, teal always on, grey closed), each dot with its own shape too.
- Mono only for data: record numbers, timestamps, sys_id, field changes, key hints.
- The journal links back into the record; its entries are plain text on the rail, with no boxes.
- The record's title bar follows the reader: a compact bar pins under the shell once the actions scroll away.

## Colors

Near-achromatic cool graphite with one signal orange and four quiet state colours. Every token is a `light-dark()` pair on `:root`; the theme follows `prefers-color-scheme` unless the visitor toggles (`data-theme` on the root). The `-dark` / `-darkmode` keys above are the dark halves of the same tokens.

### Primary
- **Signal Orange** (accent / accent-dark): the action colour. Fills the primary UI action (Contact), the selected tab rule and the KA mark (the logo), and is the focus ring on the dark shell. Hover deepens to **Signal Hover** (accent-hover) on light and brightens on dark.
- **Burnt Signal** (accent-ink / accent-ink-dark): orange as a line: keyboard focus outlines, the palette caret and the active palette item's icon.
- **Signal Wash** (accent-wash / accent-wash-dark): the highlight where a journal jump lands, which is a focus state in all but name.
- **On-Accent** (on-accent): near-black text and the mark's stroke on orange fills; never white.

### State
Each state colour passes 4.5:1 as text on Sheet, Well, Canvas and the Active wash in both themes, so it also clears 3:1 as a dot.
- **State Active** (state-active / state-active-dark, #13733a / #46c97a): Active and Valid. The header pill's label, dot and 30% edge, list dots for Active and Valid, the verified check on the certification.
- **State Active Wash** (state-active-wash, #e6f4eb / #163223): the header pill's ground.
- **State Progress** (state-progress, #1f62c8 / #72a9ff): In Progress, as a half-filled dot with a ring. Text selection uses it at 22%.
- **State Always** (state-always, #0b766f / #3cc4b4): Always On, a calm teal with a ring that slowly breathes.
- **State Closed** (state-closed, #666b71 / #8f959b): Closed Complete, a neutral grey.

### Neutral
- **Workspace Canvas** (canvas): the ground behind the sheets.
- **Sheet** (sheet): forms, lists, panels, palette, the compact record bar, chips, keycaps.
- **Read-only Well** (well): locked field values, list headers, hovered actionable rows and journal entries, hovered buttons and menu items, the active palette item, the XML body.
- **Hairline** (line) and **Field Rule** (line-strong): sheet and overlay borders and row dividers in Hairline; field, button, chip and keycap borders, the journal rail and its hollow nodes, and scrollbars in Field Rule.
- **Ink / Label Ink / Meta Ink** (ink, ink-2, ink-3): values, labels, metadata; Ink also fills the preview panel's Live button, and Meta Ink fills the newest journal node. All pass AA on sheet, well and canvas in both themes. Tooltips and the message bar invert Ink and Sheet, so they are dark on light and light on dark.
- **Shell** (shell, shell-field, shell-line, shell-ink, shell-ink-2): the application bar, dark in both themes (deeper still in dark mode). Shell also grounds the "Live" tag on project screenshots.

### Named Rules
**The One Signal Rule.** Orange appears in exactly three roles: the Contact action, the selected tab rule, and focus (rings, the caret, the jump highlight). The KA mark keeps it as the logo. Orange never marks a state, a link, a hover or a check, and is never decorative: no orange headings, icons at rest, borders at rest or backgrounds for emphasis.

**The Fill-Not-Ink Rule.** On light backgrounds the bright orange never carries text. It is a fill under dark text, a rule of 2px and up, or a thin stroke that only appears together with Signal Wash (the jump highlight). Lines in orange use Burnt Signal.

**The Meaning Rule.** A state colour always means its state and appears nowhere else. Every state dot also differs in shape (solid, half, ringed), so the state never depends on hue alone, and the label is always written beside it.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui)
**Body Font:** Schibsted Grotesk (with system-ui)
**Label/Mono Font:** Chivo Mono (with ui-monospace)

**Character:** a sturdy newsroom grotesk that stays plain at 13px and gets presence at display size, paired with a narrow grotesque mono for everything the system generates.

### Hierarchy
- **Display** (700, clamp 28 to 44px, 1.0, tight tracking): the name in the record header, once per page. It stays the strongest text on the page and holds one line from 640px up.
- **Title** (700, 24px, 1.15): the record name in the preview panel.
- **Body** (400, 15px, 1.45; 1.35 inside field wells): field values, the palette input at 16px.
- **Cell** (400, 14px): list cells, palette items, the shell search label. Row titles and tab labels take 600.
- **Action** (600, 13px, 1.0): button text, the state pill, the table name in the title bar.
- **Label** (500, 13px, 1.2): field labels, chips, menu items. List headers and palette group names sit at 600, 12px.
- **Mono** (500, 13px, tabular): record numbers, journal field changes (at 450), XML.
- **Meta** (450, 12px mono): timestamps, filter breadcrumbs, card dates, footer metadata, palette hints, tooltips (at 500).
- **Key** (500, 11px mono): keycaps and the shell shortcut hint.

### Named Rules
**The Generated-Text Rule.** Mono marks text the system would have generated (numbers, timestamps, field names, sys_id, key hints). Human words stay in the grotesk.

**The One-Line Rule.** No sentence on the page runs longer than one line at desktop width.

## Layout

A sticky 48px shell bar spans the top: a three-column grid with the search centred at up to 420px. Below it the workspace (max 1360px, 20px top and 24px side padding; 12px under 640px) holds the record. At 1180px and up the record is a two-column grid with a 20px gap: the main column (record sheet, then the related-lists sheet) and a 360px activity column that sticks 20px below the shell and scrolls on its own. Under 1180px the activity sheet drops between the record sheet and the related lists, where a form embeds its journal; under 640px the sheet gap tightens to 12px.

The compact record bar pins directly under the shell at every width once the record's own actions scroll out of view. It sits on the same workspace grid as the sheets, so it spans the record column only at 1180px and up and the full content width below.

Fields run in two columns (24px column gap, 16px row gap) down to 640px, then one; Stack and Short description span the full width. Related lists are measured by their container, not the viewport: at 820px and narrower the Stack column drops and the number and subtitle columns narrow (88px, 18%); at 600px and narrower rows become stacked cards with a per-list grid (number and state on the first line, title, subtitle, mono dates). On phones the record header stacks title bar, identity, then actions; the actions share the row with Contact first and widest.

Spacing follows a 4px base (4, 8, 12, 16, 20, 24, 32, 40, 48); groups are tight inside and separated by 20px or more. Anchored scrolling leaves room for the shell and the compact bar (68px).

## Elevation & Depth

Mostly flat. Sheets sit on the canvas with a hairline border and a faint two-layer shadow; only things that float (preview panel, command palette, context menu, tooltip, message bar, XML dialog) lift, with an offset soft-blur shadow and a 42% graphite scrim behind modal ones. In dark mode the same shadows switch to plain black at higher opacity.

### Shadow Vocabulary
- **Sheet** (`0 1px 2px rgb(16 20 26 / 0.05), 0 2px 8px rgb(16 20 26 / 0.04)`): resting sheets and the compact record bar.
- **Overlay** (`0 12px 32px rgb(10 12 16 / 0.18), 0 2px 6px rgb(10 12 16 / 0.08)`): palette, menus, tooltips, message bar, XML dialog, skip link.
- **Panel** (`-16px 0 40px rgb(10 12 16 / 0.22)`): the record preview side panel.
- **Keycap** (`inset 0 -1px 0` in Field Rule): the bottom edge of a key; inside the key, not under it.
- **Halo** (`0 0 0 3px` in orange at 30%): the jump highlight only, fading out over 1.6s.

### Named Rules
**The Flat-At-Rest Rule.** Nothing on the sheet casts a shadow of its own. Depth is for things that float above the record.

## Shapes

Small, exact corners: 3px chips, 4px fields, buttons, keycaps and tooltips, 6px sheets, menus, palette items, journal-entry hovers and the message bar, 10px for the palette, the XML dialog and the bottom corners of the compact record bar (which has no top border; it hangs from the shell). Pills are fully round and reserved for state. Avatars and state dots are circles; avatars carry a thin neutral ring set a few pixels off the photo. Borders are 1px hairlines; a one-sided border is only ever a divider or the edge where a surface meets another (the panel's left edge), never a coloured accent stripe. Project screenshots are framed at their own aspect ratio, never cropped to a fixed frame.

## Components

### Shell bar
Dark, 48px, in both themes. KA mark (orange tile, On-Accent stroke) at left; a search trigger styled as a field (Shell Field ground, Shell Line border, "Search" in Shell Ink 2, a mono hint showing Ctrl K or ⌘K) centred; a ghost theme toggle and a 28px round avatar at right, ringed 1.5px in Shell Ink 2 at 45% with a 2px gap. Focus on the shell uses bright orange, which reads on the dark ground. Under 640px the search collapses to a 40px icon button.

### Record header
A 52px title bar (the more-actions icon button, table name at 600, mono record number in Label Ink; LinkedIn, GitHub and Contact at the right) over a Hairline rule, then the identity row: a 64px round photo (52px under 640px) with a Hairline edge and a 1.5px neutral ring 3px off the photo, the name in Display, and the State Active pill. Photo, name and pill share a centre line; where the pill no longer fits beside the name it wraps under it and the photo centres on the stack. The record footer carries one mono line in Meta Ink: `Updated by k.altiparmakis` and the deploy time.

### Buttons (UI actions)
- **Shape:** 4px corners, 32px tall (44px under 640px; 40px inside the compact bar), 14px side padding, Action type, 14px icon in Meta Ink.
- **Primary:** Signal Orange fill and border, On-Accent text and icon. Contact only, in the record header and the compact bar.
- **Ink:** solid Ink fill and border, Sheet text; hover mixes 16% Sheet into the fill. The preview panel's Live button.
- **Secondary:** Sheet ground, Field Rule border, Ink text; hover to Well with a slightly darker border.
- **Icon button:** 32px (40px under 640px), transparent, Label Ink; hover and open state on Well.
- **Press:** a 1px drop on `:active`. Transitions are colour only, 0.12s.
- **Focus:** 2px Burnt Signal outline, 2px offset, on every interactive element.

### Keycaps
Sheet ground, Field Rule border with an inset bottom shadow in the same colour, 4px corners, 20px tall, Key type in Label Ink. Used in the palette close button and footer; the shell hint is a flatter variant on the shell ground.

### Read-only field
Label (13px, Label Ink) above a Well with a Field Rule border and 4px corners, at least 40px tall; value in body type; a 14px lock in Meta Ink sits inside the right edge. A reference value (Certification) is a 600-weight link with a Field Rule underline that firms to the text colour on hover, and a verified check in State Active. A list value (Stack) renders as chips inside the well. Hovering a field shows its field name (`u_role`) in an inverted mono tooltip with a small arrow.

### State
- **Pill** (record header only): 26px, State Active Wash ground, a State Active edge at 30%, State Active label and 8px dot.
- **Dot + label** (lists, Off-duty included): 9px; solid State Active (Active, Valid), half State Progress with a ring (In Progress), State Always with a 1.5px ring that slowly breathes (Always On), solid State Closed (Closed Complete).

### Chips
Sheet ground, Field Rule border, 3px corners, 24px tall, Label type. Used for stack values; never interactive.

### Related lists (tabs + list view)
Real ARIA tabs with a row count in Meta Ink, e.g. `Projects (3)`; 48px tabs, selected in Ink with a 3px Signal Orange rule that slides to the selected tab, others in Label Ink. Panels slide in from the side the visitor moved toward. Each panel shows a one-line mono filter breadcrumb, then a list view: 36px Well header row, 48px rows divided by hairlines, mono record numbers, state as dot + label. Only actionable rows (projects) get the Well hover wash and pointer; they carry a 28px info button that turns Ink on row hover and open the preview panel. Rows are keyboard-navigable with the arrow keys. Under 640px tabs scroll with an edge fade.

### Record preview panel
A modal side sheet from the right, up to 600px wide, full height, Panel shadow over the scrim, hairline left edge. Header: table name, record number and close button. Body: record name (title), one-line description, the screenshot framed at its own aspect ratio in a Hairline-bordered well, stack chips, an optional note field. When the project is live the screenshot is a link: on hover or focus its border firms to Field Rule and a "Live" tag on the Shell ground fades in at the top right. Footer: `Code` (secondary) and `Live` (Ink); under 480px they stack with Live on top.

### Compact record bar
The record's title bar in short form: 52px, Sheet ground, Hairline border on three sides with no top, 10px bottom corners, Sheet shadow. Name at 600, mono record number in Meta Ink (hidden under 420px), Contact at the right. It slides down from under the shell when the record's actions leave the viewport and back up when they return.

### Activity entry
A vertical rail in Field Rule with one 11px node per entry; the newest node is solid Meta Ink, the rest are hollow. No box: each entry is a line with the actor `system` and a mono timestamp, then the mono field-change line below it (field name in Label Ink, new value in Ink at 700, old value struck through in Meta Ink), with 18px between entries. The whole entry is a button; hover washes it to Well with 6px corners. Activating an entry switches tab or scrolls to the field or row it changed and flashes it with Signal Wash and an orange ring that fades over 1.6s.

### Command palette
A modal dialog 12vh from the top (8px on phones), 560px max, 10px corners, Overlay shadow; it fades and settles from 6px above. Search input (16px), grouped results (Jump to, Actions, Records, Off-duty, System; Experience, Certifications and Off-duty rows appear only when searched), 40px items (44px on phones) with 6px corners; the active item sits on Well with a Hairline inset ring and a Burnt Signal icon (the palette's focus); mono hints at the right. Arrow keys move, Enter runs, Esc closes. The close button shows an Esc keycap on fine pointers and an Ink "Cancel" on touch or under 640px, where the key-hint footer is hidden.

### Context menu and dialogs
Right-click on the record header (or the more-actions icon button) opens a 212px menu of 34px items: Copy URL, Copy sys_id, Show XML; hover and focus on Well, focus with a 2px inset Burnt Signal ring. Copies confirm with an inverted message bar under the shell. Show XML opens a dialog (840px max, 10px corners) with the record as an XML unload in mono on Well.

### Motion
Two curves: a soft ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`) for most things and an expo ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) for the tab rule and the panel. The record opens with a skeleton shimmer, then fields settle 6px upward in a 26ms stagger. Colour changes take 0.12 to 0.2s; overlays 0.16 to 0.34s. Under reduced motion nothing travels: transitions become 0.14s fades and colour changes, the panel and compact bar appear in place, loops stop, and a journal jump leaves a static Signal Wash mark instead of the flash.

## Do's and Don'ts

### Do:
- **Do** keep every value on the page traceable to data.js; the page renders from it.
- **Do** use Signal Orange only for Contact, the selected tab and focus (The One Signal Rule), and state colours only for their states (The Meaning Rule).
- **Do** use mono only for generated text: numbers, timestamps, field names, sys_id, key hints.
- **Do** keep sentences to one line and labels to one or two words.
- **Do** theme the browser surfaces: selection in State Progress at 22%, focus in Burnt Signal, scrollbars in Field Rule.
- **Do** give touch targets room under 640px: 44px buttons and palette items, 40px icon buttons.
- **Do** frame screenshots at their own aspect ratio, with a hairline border.
- **Do** respect `prefers-reduced-motion`: no travel, only 0.14s fades and colour changes, and a static mark where the journal lands.

### Don't:
- **Don't** use any vendor logo, wordmark, product name or vendor theme colour; the page must never pass for an official platform page.
- **Don't** put an eyebrow label above a heading; the record number lives in the title bar.
- **Don't** use coloured side stripes, gradient text, glass, glow or hard offset shadows.
- **Don't** use Unicode glyphs or emoji as icons; icons are authored SVG at a 1.5px stroke.
- **Don't** give non-actionable rows a hover wash or pointer; hover means "this opens something".
- **Don't** invent content: no clients, metrics, testimonials or skills beyond the record.
