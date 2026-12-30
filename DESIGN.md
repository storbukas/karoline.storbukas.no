---
name: Karoline Storbukås
description: A one-page professional profile in Norwegian, set like the profile interview in a weekend paper.
colors:
  paper: "#FFFFFF"
  green: "#173F33"
  green-deep: "#0F2E25"
  sage: "#DCE8DF"
  ink: "#17261F"
  ink-soft: "#3D584C"
  saffron: "#E2A72E"
typography:
  display:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.4rem, 10.4vw, 9.375rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 3.05vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.25
  title-entry:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.9vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.2
  standfirst:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.25rem, 1.95vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.38
  intro:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.125rem, 1.5vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
  action:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1.6vw, 1.375rem)"
    fontWeight: 700
    lineHeight: 1.2
  route:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.375rem, 2.6vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  meta:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.35
  fact:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.28
  caption:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  none: "0px"
spacing:
  rule: "6px"
  divider: "2px"
  gutter: "clamp(1.25rem, 6.67vw, 6rem)"
  gap: "clamp(2rem, 5vw, 4.5rem)"
  aside: "17.5rem"
  measure: "78rem"
  tap: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.green-deep}"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.green}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1.5rem"
  button-paper-hover:
    backgroundColor: "{colors.sage}"
  button-compact:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.95rem"
    height: "{spacing.tap}"
  fact-box:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    typography: "{typography.fact}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.25rem 1.2rem"
    width: "{spacing.aside}"
  fact-box-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.green}"
    typography: "{typography.label}"
    height: "{spacing.tap}"
  byline-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.green}"
    height: "3.5rem"
  qr-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "1rem 1rem 1.1rem"
  skip-link:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    padding: "0.9rem 1.1rem"
---

# Design System: Karoline Storbukås

## Overview

**Creative North Star: "The Weekend Profile"**

The page is set like the profile interview in a weekend paper: a headline name, one clear standfirst about what she does, her face in the margin and the facts in a box. Everything else on the page follows from that newspaper grammar. Sections open under a thick rule, a heading and a line of dates; the record runs in a wide text column; a small box in the margin carries the facts a reader wants to check.

The materials are few and plain. A white page, one deep green for every heading, rule and filled control, a pale sage for the fact boxes and one band, near-black green for text. Two typefaces with fixed jobs: a grotesque for names, headings and labels, a book serif for sentences. Corners are square, nothing casts a shadow, and depth comes only from flat fields of colour that run the full width of the window.

The page stays still. On load the top rule draws from left to right and the headline settles once. After that the only thing that moves is the byline bar, which slides in when the headline has left the screen.

**Key Characteristics:**
- A name at headline scale, set on two lines in deep green.
- A 6px green rule opens every section; 2px green lines divide groups inside one.
- A sage fact box in the right margin, repeated in the hero and in each section that has facts.
- Grotesque for headings and labels, serif for reading text, no italics in display.
- Square corners, no shadows, no gradients, no hairlines.
- One saffron mark, kept to selection, link hover and the focus ring of the white button on the green field.

## Colors

A white page and a single family of greens, with one warm mark that almost never shows.

### Primary
- **Deep Green** (`green`, #173F33): the headline, every heading, the section rules and dividers, links, list markers, the filled button, the closing field and the browser theme colour. It is the one colour that carries identity.
- **Deeper Green** (`green-deep`, #0F2E25): the hover state of the filled green button, and nothing else.

### Secondary
- **Sage** (`sage`, #DCE8DF): the fact box, the full-width band behind the earlier-role section, the placeholder behind the portrait while it loads, the hover state of the white button, and on the green closing field the section rule, the footer line and its divider.

### Tertiary
- **Saffron** (`saffron`, #E2A72E): the text-selection background (with ink text), the underline colour of a hovered link, and the focus ring of the white button on the green field. It never fills a control and never colours text.

### Neutral
- **Paper** (`paper`, #FFFFFF): the page, the byline bar, the fact box when it sits on the sage band, the QR card and the white button on the green field.
- **Ink** (`ink`, #17261F): body text and the values in the fact box.
- **Soft Ink** (`ink-soft`, #3D584C): the meta lines under headings (dates, institution) and the role in the byline bar.

### Named Rules
**The One Mark Rule.** Saffron appears only where the visitor acts on the page: selecting text, hovering a link, tabbing to the white button on the green field. It is absent from the page at rest.

**The Focus Ring Rule.** A focus ring is a 3px outline offset by 3px. It is green on white surfaces and white on the green field. Saffron on white reaches only 2.1:1, so it is not used as a ring against the page; the white button on the green field takes a saffron ring because a white ring would merge with the button.

## Typography

**Display Font:** Familjen Grotesk (with Helvetica Neue, Arial, sans-serif), self-hosted as a variable woff2, weights 400 to 700.
**Body Font:** Literata (with Georgia, Times New Roman, serif), self-hosted as a variable woff2, weights 400 to 600, optical sizing on.

**Character:** The grotesque is wide, heavy and slightly warm, and it speaks in names and labels. The serif is a book face that reads comfortably at length. The pairing is the newspaper one: headline in sans, story in serif.

### Hierarchy
- **Display** (700, `clamp(3.4rem, 10.4vw, 9.375rem)`, line-height 0.9, tracking -0.04em): the name, one word per line. Below 62rem the middle value becomes 19vw with a ceiling of 8.5rem so the name still fills the column.
- **Headline** (700, `clamp(1.75rem, 3.05vw, 2.75rem)`, 1.08, -0.02em, balanced wrap): section headings, directly under a section rule.
- **Title** (700, 1.1875rem, 1.25): the group heading in the left column of a section. Education entries use a larger variant (`clamp(1.25rem, 1.9vw, 1.5rem)`, 1.2). An entry holds a heading, a meta line and either a short paragraph or a bullet list (used for publications). A section may also consist of the intro alone, for a role that needs one paragraph and no groups.
- **Standfirst** (serif 400, `clamp(1.25rem, 1.95vw, 1.75rem)`, 1.38, max 34em): the single paragraph under the name.
- **Intro** (serif 400, `clamp(1.125rem, 1.5vw, 1.3125rem)`, 1.5, max 34em): a short opening paragraph for a section, used where the heading needs a sentence of context.
- **Body** (serif 400, 1.0625rem, 1.6, bullet column max 38rem): running text and bullet points.
- **Label** (700, 0.9375rem, 1.2, tracking 0.08em, uppercase): navigation links only.
- **Action** (700, `clamp(1.0625rem, 1.6vw, 1.375rem)`, 1.2): buttons and the links beside them. **Route** (700, `clamp(1.375rem, 2.6vw, 2.25rem)`, 1.15, -0.015em) is the large contact link on the green field.
- **Meta** (400, `clamp(1.0625rem, 1.5vw, 1.25rem)`, 1.35, Soft Ink): dates and organisation under a heading.
- **Fact** (400, 1rem, 1.28; label in 700 Deep Green): fact box content. **Caption** (400, 0.9375rem) serves the QR caption and the footer line.

### Named Rules
**The Two Voices Rule.** The grotesque names things; the serif says things. Headings, labels, facts, dates and controls are in Familjen Grotesk. Sentences a visitor reads are in Literata.

**The Upright Display Rule.** Display and headings are never italic and only ever weight 700.

## Layout

One centred column with a maximum content width of 78rem and a fluid gutter (`clamp(1.25rem, 6.67vw, 6rem)`). Inside it, the hero, every section and the closing field share one two-column grid: a flexible text column and a fixed 17.5rem margin column, separated by `clamp(2rem, 5vw, 4.5rem)`.

- **Hero:** name, standfirst and action row on the left; the 4:5 portrait with a fact box directly under it in the margin.
- **Sections:** rule, heading and meta line span the full width. Below them the text column holds the intro, where there is one, and the groups; the fact box sits in the margin, aligned with the top of the text and spanning its first two rows.
- **Groups:** inside the text column a group is its own two-column grid, a 13rem heading column and the bullet list, with a 2.25rem gap. Groups are separated by a 2px green line and 2.4rem of space.
- **Bands:** two fields run the full window width behind the centred column. The sage band holds the earlier-role section; the green field holds contact and the footer line.
- **Rhythm:** sections end with `clamp(3.5rem, 7vw, 6.5rem)` of space; the heading sits `clamp(1rem, 1.5vw, 1.35rem)` under its rule; the grid starts `clamp(2rem, 4vw, 3.25rem)` under the heading.

Breakpoints:

- **At 62rem and below** every grid becomes one column. In the hero the portrait and fact box sit side by side under the action row (portrait 7 to 11rem wide, box filling the rest). In a section the fact box moves ahead of the groups (after the intro, where there is one), limited to 26rem wide; in the education section it moves after the entries instead. Group headings stack above their bullets.
- **At 34rem and below** the portrait moves directly under the headline at 9.5rem wide, ahead of the standfirst, so her face is on the first screen; the fact box follows the action row at full width, the primary button fills the row, the role disappears from the byline bar and the QR card is hidden (the visitor is already on the phone that would scan it).
- **At 23rem and below** navigation labels shrink to 0.8125rem with 0.05em tracking so the three links stay on one line, and the portrait narrows to 7.5rem.

**The Tap Target Rule.** Navigation links, the links in the action row, the byline name, the footer contact links and every button are at least 2.75rem (44px) tall.

**Print.** The page prints as a plain document: 16mm by 15mm margins, 10.5pt black text, the name at 30pt, headings at 15pt, rules at 1.5pt black. Navigation, byline bar, skip link, buttons and the QR card are removed, all fields and fact boxes lose their background, links lose their underline, and groups, entries and list items do not break across pages.

## Elevation & Depth

Flat. There are no shadows anywhere, no gradients, no blur and no overlapping layers. Depth is tonal: a paper page, a sage field, a green field, and a box that takes the opposite tone of the field it sits on (sage on paper, paper on sage, paper on green).

The one fixed layer is the byline bar. It separates itself from the page with the 6px green rule along its bottom edge, not with a shadow.

### Named Rules
**The Opposite Tone Rule.** A box is always the tone its field is not. On the sage band the fact box turns to paper; on the green field the QR card and the button are paper.

## Shapes

Every corner is square (0px radius): buttons, boxes, the portrait, the QR card, the bars. List markers are 0.45rem green squares. The download icon is drawn with square line caps at a 2.25 stroke.

Lines come in two weights only. The 6px rule opens the page, opens every section and closes the byline bar. The 2px line divides groups inside a section and sits above the footer line. There are no 1px hairlines and no boxed outlines. Links are underlined at 2px (3px on the large contact links) with a 0.2em offset.

### Named Rules
**The Two Weights Rule.** A line is either a 6px section rule or a 2px divider. If a third weight seems necessary, the structure is wrong.

## Components

### Buttons
A flat, square, filled block with bold grotesque text and an optional download icon to the left (1.1em, 0.6rem gap).
- **Primary:** green fill, white text, padding 0.95rem 1.5rem. Hover darkens to Deeper Green over 0.2s; pressing moves it down 1px. Focus shows the green ring.
- **Paper:** used on the green field. White fill, green text; hover turns the fill to sage; focus shows a saffron ring.
- **Compact:** the byline-bar version. 0.9375rem text, padding 0.6rem 0.95rem, minimum height 2.75rem.
- Below 34rem the primary button in the action row fills the width and centres its content.

### Text links
Green, underlined at 2px in the text colour. On hover only the underline changes, to saffron, over 0.2s. On the green field links are white. Navigation links carry a transparent underline that turns saffron on hover.

### Fact box (signature component)
A definition list on a flat sage field: a bold green label with its value beneath in ink, set in the grotesque at 1rem, 0.6rem between pairs, padding 1.1rem 1.25rem 1.2rem. It is 17.5rem wide in the margin, attaches directly under the portrait in the hero with no gap, and turns to paper on the sage band. It holds short, checkable facts, never sentences.

### Navigation
Four uppercase tracked labels in a wrapping row at the top left, directly above the first 6px rule. No background, no fixed position, no menu button at any width.

### Byline bar (signature interaction)
A slim paper bar fixed to the top of the window with a 6px green rule on its bottom edge. It holds the name (bold, links to the top), the role in Soft Ink (truncated with an ellipsis, hidden below 34rem) and a compact primary button pushed to the right. It is off screen and inert while the headline is visible, and slides down over 0.45s when the headline leaves the viewport. It slides back up when the headline returns.

### Section header
A 6px rule, a Headline heading and an optional Meta line with dates and organisation separated by a middle dot. On the green field the rule is sage and the heading white.

### Group and bullet list
A Title heading in a 13rem left column with its bullets on the right. Bullets use the square green marker, 1.35rem indent and 0.8rem between items.

### Portrait
A 4:5 crop, 17.5rem wide on desktop, square corners, no frame or caption. It stays modest in size at every width.

### QR card
A paper box on the green field holding the QR code and a one-line caption. Hidden below 34rem and in print.

### Skip link
A green block with white bold text that drops in at the top left on keyboard focus, with the standard green ring.

### Motion
One easing curve throughout (`cubic-bezier(.16, 1, .3, 1)`). On load the top rule scales in from the left over 0.9s and the two lines of the name rise 0.14em and fade in over 0.8s, the second 0.07s after the first. Nothing else animates on load or on scroll. With reduced motion requested the load animations do not run, the byline bar appears and disappears without sliding, hover transitions are removed and anchor scrolling is instant.

## Do's and Don'ts

### Do:
- **Do** open every section with the 6px green rule, then the heading, then the meta line.
- **Do** put checkable facts in a fact box in the 17.5rem margin, and move it into the text flow below 62rem.
- **Do** give a box the opposite tone of its field: sage on paper, paper on sage, paper on green.
- **Do** set headings, labels, facts and controls in Familjen Grotesk at 700 or 400, and reading text in Literata at 400.
- **Do** keep every corner square and every field flat.
- **Do** keep focus rings at 3px with a 3px offset, green on white and white on green.
- **Do** keep navigation links, action links and buttons at least 2.75rem tall.
- **Do** keep load motion to the rule and the headline, and remove it under reduced motion.

### Don't:
- **Don't** use saffron as a fill, a text colour or a focus ring against the white page; on white it reaches only 2.1:1.
- **Don't** add a third line weight, a 1px hairline or an outlined box.
- **Don't** add shadows, gradients, blur or rounded corners.
- **Don't** set display or headings in italic, or in any weight other than 700.
- **Don't** enlarge the portrait beyond the margin column or give it a decorative frame.
- **Don't** add scroll-triggered animation; the byline bar is the only element that responds to scrolling.
- **Don't** add skill bars, ratings, badges or a sidebar résumé layout.
- **Don't** let the page resemble its sibling site, larserik.storbukas.no.
