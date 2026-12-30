# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who look Karoline up after meeting her name somewhere else: board members, recruiters and partners who want to check who she is, and colleagues and professional contacts (confirmed 2026-12-09, widened 2026-12-27). Most arrive from a search on her name or from LinkedIn. They read once, quickly, and many read on a phone.

Lars Erik Storbukås builds and maintains the site. Karoline owns the facts about herself.

## Product Purpose

The personal site of Karoline Midtsundstad Storbukås at karoline.storbukas.no. It is a standing professional profile of a leader: who she is, what she is responsible for now, what she has done, and how to reach her.

Success is that a visitor leaves with an accurate and current picture of her that matches what they read elsewhere, and that a search on her name finds this page with a correct title and description. No action is asked of the visitor. Contact details are there for those who want them.

The site last changed in December 2017, when it was a job-seeking CV for a master's student. That page is replaced.

## Positioning

From her CV (December 2026): five years in the management group of Norwegian Concept, in a role that reaches from people and HSE to financial follow-up and commercial priorities. Earlier she was responsible for para-sport in Agder for Norges idrettsforbund, where she took the project «Åpen hall» from idea to a running offer. Her title is HR-leder (Head of People & Culture); the page shows that the role is wider than the title.

## Operating Context

- Visitors arrive from a search on her name, from LinkedIn, or from a link she shares.
- The page is read once, to confirm a person. It is not a place visitors return to.
- Search engines and link previews are part of the audience. The page carries a title, a description, a canonical address, Open Graph tags and schema.org Person data, and the site has `robots.txt` and `sitemap.xml`.
- The site is a single page in Norwegian bokmål.
- A sibling site, larserik.storbukas.no, is built and maintained by the same person. Its way of handling contact details is the model for this one. This site must not look like it.

## Capabilities and Constraints

Confirmed:

- Plain static HTML and CSS, served by GitHub Pages from this repository at karoline.storbukas.no (`CNAME`). No build step. `_config.yml` keeps working documents off the published site.
- Norwegian bokmål only.
- The 2017 template code does not have to be kept.
- Professional content only. Nothing about her private life goes on the site: no age, family, children or home neighbourhood.
- The main heading is "Karoline Storbukås". The full name, Karoline Midtsundstad Storbukås, appears in the page title, the description, the structured data and once in the text, because people search for both forms.
- Her employer is named and her responsibilities are described. Internal figures and internal events stay off the page: headcount, sick-leave percentages, staffing decisions and details of the 2024 acquisition.
- Public contact routes are email, LinkedIn and phone. The email address and LinkedIn are shown on the page. The phone number is only in the contact card: a QR code and the same card as `karoline-storbukas.vcf`. The QR code must be regenerated when the card changes.
- The page must not read as a job application: no selling language, no skill ratings, no "open to work".
- It must not read as a stiff corporate résumé either, and not as too playful for someone who sits in a management group.
- The CV and other source documents are private and never committed. This repository is public on GitHub, so private details never go in tracked files.

Open decisions:

- Whether results with figures from her current job may be shown later. They are in the CV and are held back today.

## Brand Commitments

- The name and the domain karoline.storbukas.no.
- The page speaks in the first person, in Norwegian, as her CV does.
- The portrait supplied on 2026-12-27 (`img/karoline-storbukas-*.jpg`).

## Evidence on Hand

- Her CV, December 2026 (private): profile, current role with three areas of responsibility, the para-sport role at Norges idrettsforbund (2020 to 2021) and the project «Åpen hall», part-time work for Kristiansand kommune alongside school and studies (2011 to 2018), education, voluntary roles, two publications, languages and tools.
- Education: master's in political science and management, specialising in organisation and leadership, Universitetet i Agder (2016 to 2018), with a thesis on the scheme Aktiv på dagtid; bachelor's in work and organisational psychology, Universitetet i Bergen (2012 to 2015).
- «Åpen hall» was funded with 700,000 kroner from Stiftelsen Dam. This figure is public and may be shown.
- LinkedIn: linkedin.com/in/karoline-ms/
- Portrait: `img/karoline-storbukas-960.jpg` and smaller sizes, cropped from a photo supplied by the family.

Absent, and not to be invented: testimonials, references, press links, a professionally shot portrait, any English copy.

## Product Principles

1. **The CV is the source of truth.** The site says nothing about her that the CV, or Karoline herself, does not.
2. **Show the whole remit.** The title says HR; the record shows leadership, operations, finances and people. The page lets the record speak.
3. **Stay true without upkeep.** The last version went nine years without an update. Prefer facts that do not expire.
4. **Professional, not private.** The site shows her work. Her private life stays off it.
5. **Reachable without being exposed.** Contact details are easy for a person to get and hard to harvest.
6. **Nothing is asked of the visitor.** This is a profile, not an application or a pitch.
