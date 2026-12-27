---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: the profile page (index.html)

## Scope and mode

The whole site: one profile page in Norwegian bokmål at `/`. Mode: Persuade, tempered by the product principle "nothing is asked of the visitor".

## Audience, job, content, constraints

- Visitor: someone who met her name elsewhere (a board member, a recruiter, a partner, a colleague) and opens the page to check who she is. Short visit, often on a phone, often from a search on her name.
- Job: see the name, the face, the current role and the record, and leave with it confirmed. Contact is available, never pushed.
- Content: her CV from December 2026, in the first person. Employer named; internal figures and internal events held back (see PRODUCT.md).
- Confirmed misses to avoid: a job application, a stiff corporate résumé, a copy of larserik.storbukas.no, anything too playful for a management-group member. The portrait must stay modest in size (user, 2026-12-27).
- Constraints: static files on GitHub Pages, no build step, self-hosted fonts, search metadata complete.

## Direction contract

THESIS: The page is the profile interview from the weekend paper: a headline name, a short standfirst in her own voice about what she does, her face beside it and the facts in a box. It refuses the sidebar résumé with skill bars and the anonymous one-column personal page.

OWN-WORLD: White page, deep green #173F33 for headlines, thick 6px rules and one full-bleed closing field, sage #DCE8DF for the fact boxes and for one full-bleed band behind the earlier role (where the fact box turns white), near-black green text, one saffron mark for text selection, link hover and the focus ring of the white button on the green field (all other focus rings are green on white or white on green, since saffron on white fails 3:1). Familjen Grotesk for headlines and labels, Literata for the standfirst and body. Square corners, two rule weights only (6px section rules, 2px dividers inside a section), no hairlines, no shadows, no italics in display. The fact box (bold label over value, on sage) is the recurring component.

STORY: The visitor sees who she is and what she is responsible for now, sees from the three areas of responsibility that the role is wider than the title, checks the record (current role, «Åpen hall», education) and leaves with what they heard confirmed. Those who want to reach her save the contact card or write.

FIRST VIEWPORT: Navigation top left above a thick green rule spanning the content width. Left: the name on two lines at headline scale, a standfirst of three to four lines in Literata, then the action row with "Lagre kontaktkort" as a filled green control followed by e-mail and LinkedIn links. Right margin: a small 4:5 portrait (about 280px wide) with the sage fact box under it (navn, stilling, arbeidsgiver, bosted, utdanning; the full name appears here and in the footer line). The next section's rule and heading show at the fold. Primary action: "Lagre kontaktkort". Signature interaction: a slim byline bar with her name, role and the contact-card control that slides in once the headline has left the screen. Motion grammar: on load the top rule draws from left to right and the headline settles once; nothing else animates.

FORM: Portrettet, the press profile, candidate 2 of 7 on the ordered list for the sharpened brief; chosen by the user in the safer hand with the words "Prefer the first one in this deck, only criticism is that the photo is too big." seed:3046a76127242ba6

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Whether results with figures from her current job are shown later.
