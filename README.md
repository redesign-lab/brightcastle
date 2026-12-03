# Bright Castle Cleaning Services Ltd — Website

A zero-to-one brand and homepage build for **Bright Castle Cleaning Services Ltd**, a cleaning company based at
87 Wells House Road, Willesden, London NW10 6ED.

Static site (HTML5 + CSS3 + vanilla JS), no build step, no dependencies, no backend.
Ready to serve directly from GitHub Pages.

---

## 1. Brand identity

| Element | Decision |
| --- | --- |
| Logo concept | Castle-mark: a squared turret silhouette with a rounded archway, brass "keystone" base line and a four-point sparkle for *bright*. Wordmark set in Montserrat 700, descriptor in letterspaced 600. |
| Logo assets | `assets/logo/logo-primary.svg` (positive), `logo-light.svg` (reversed for dark), `logo-mark.svg` (symbol only), `favicon.svg` (app tile) |
| Primary | Castle Teal `#0E4A4A` |
| Deep | `#082F2F` (dark sections and footer) |
| Secondary / surface | Stone Ivory `#FBF8F2`, Stone `#F0EBE0` |
| Accent | Antique Brass `#C8A34A`, soft `#E3C574`, deep `#7C5F24` |
| Text | Ink `#1E2B29`, body `#3A4644`, muted `#5A6663` |
| Display type | Montserrat 600/700/800 |
| Body type | Manrope 400/500/600/700 |
| Design direction | Editorial luxury-service: warm ivory paper, deep teal, brass detail, arch-framed photography, hairline rules instead of card shadows |

Fonts are self-hosted from `assets/fonts` (woff2, latin subset) so the site has no external requests and works offline
and on GitHub Pages sub-paths.

## 2. Content rules

Only information that is verified or present in the supplied brief is published: company name, London/Willesden
address, the email address and the public listing telephone number, and weekday opening hours. There are **no**
invented reviews, ratings, certifications, staff numbers, client logos, prices or years-of-experience claims.
Where a real detail was unknown (exact pricing, scheme memberships) the copy is deliberately neutral and directs the
visitor to ask, which is also the honest conversion path.

Service list (domestic, deep, end-of-tenancy, office/commercial, kitchen detailing, communal areas) and the London
coverage list are presented as scope of work / indicative coverage, with an on-page note that coverage is confirmed
at quote stage.

## 3. Structure

```
index.html                  Homepage (all sections)
css/style.css               Design tokens + components + responsive layers
js/script.js                Header state, mobile menu, smooth scroll, accordion, service preview, mailto form
assets/logo/*.svg           Logo suite and favicon
assets/fonts/*.woff2        Self-hosted Montserrat + Manrope
assets/images/*.jpg         Art-directed photography
assets/icons/sprite.svg     Inline SVG symbol sheet (check, arrow, phone, mail, pin, clock, sparkle, castle)
.nojekyll                   Keeps GitHub Pages from running Jekyll
```

Sections: hero → company → services (with desktop image rail) → our standard → statement band → process →
coverage → FAQ → enquiry → footer, plus a mobile quick-contact bar.

## 4. Interactions

- Sticky header with scroll state; desktop nav fades in at 860 px.
- Mobile menu (full-screen, scroll-locked, `Esc` to close, closes on link tap, `aria-expanded` maintained).
- Smooth anchor scrolling with header offset and URL hash update.
- FAQ accordion: one panel open at a time, keyboard operable, `aria-controls`/`aria-expanded` wired.
- Desktop service list swaps the preview image on hover/focus.
- Enquiry form validates name + contact, then composes a `mailto:` to `mcenaneyj@aol.com` with a pre-filled subject
  and body. **No data is submitted anywhere**; the copy states this plainly.
- `tel:` and `mailto:` links use the supplied contact details.

## 5. Accessibility & SEO

- Landmarks, single `h1`, ordered heading levels, skip link, visible focus rings (brass on light, soft brass on dark).
- Alt text on every meaningful image; decorative images are `alt=""` and hidden from assistive tech.
- Icons come from one shared SVG sprite (`assets/icons/sprite.svg`) or are inline, so there are no icon-font requests.
- Body text ≥ 4.5:1 contrast on every surface; large display type ≥ 3:1.
- `prefers-reduced-motion` disables reveals and marquees.
- Local-business structured data (name, address, hours, contact) in JSON-LD.
- `noindex, nofollow` + an on-page preview note, so the demo cannot compete with the company's real presence.

## 6. Local preview

```bash
python3 -m http.server 4173
# http://localhost:4173
```

## 7. Deploying to GitHub Pages

1. Push this branch to the repository.
2. Settings → Pages → *Build and deployment* → Source: **Deploy from a branch**.
3. Branch: this branch (or `main` after merge) · Folder: **/ (root)** → Save.
4. The site is served at `https://<user>.github.io/<repo>/`; all paths are relative, so the project sub-path works.

## 8. Testing performed

Rendered in headless Chromium at 360, 390, 430, 768, 860, 900, 1024, 1100, 1280 and 1440 px:

- No horizontal overflow at any width (measured `scrollWidth − clientWidth` = 0).
- No console errors, no failed requests, no broken images.
- Header/nav do not collide from 860 px up; logo, nav, phone and CTA all align.
- Mobile menu open/close, accordion, smooth scroll, hover preview and form validation verified by scripted interaction.
- Both self-hosted font families load; the logo suite renders correctly on light and dark.

---

Website preview built for presentation purposes. Company details are used with the owner's instruction; the
photography is AI-generated and illustrative, and does not depict real employees.
