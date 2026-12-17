# Rusell Jay L. Ching — Personal Portfolio

A simple, hand-made personal portfolio for **Rusell Jay L. Ching**, a BS Information Technology student at Northern Bukidnon State College with a growing focus on **networking**. Built with plain **HTML, CSS and JavaScript** — no frameworks, no build step, no dependencies. Open `index.html` and it works; push the folder to GitHub Pages, Netlify or any static host and it's live.

![Portfolio social preview](assets/og-image.png)

---

## What's inside

- **One clear page** — hero, about, skills (networking first), selected work, experience & learning, education, contact and footer.
- **Hand-made look** — warm paper with a subtle grain, ink borders, wobbly card corners, offset print shadows, a taped polaroid photo, a hand-drawn underline and small handwritten notes (Fraunces, Karla and Caveat).
- **Paper & ink themes** — warm paper by default, with a dark ink mode; remembers manual choices in `localStorage` (`rc-theme`), and keeps the browser `theme-color` in sync.
- **Simple interactions** — a theme toggle, a mobile dropdown menu and a contact form, all in one small JavaScript file.
- **Project highlights** — the project card has a native `<details>` toggle. No modal or filter code to maintain.
- **Contact form** — validates name, email and message client-side, then opens the visitor's email app with a pre-filled message. It never fakes a "sent" state because there is no backend.
- **Print-ready CV** — `resume.html` is a standalone, A4-formatted curriculum vitae that follows Rusell's CV (header, Personal Information, Educational Background), with a toolbar that lets visitors go back or save it as a PDF.
- **Accessible & lightweight** — skip link, semantic landmarks, labelled form fields, visible focus states, keyboard-friendly menu, reduced-motion support, and zero external libraries. Content stays fully visible even before JavaScript runs.

---

## Quick start

**Option 1 — just open it**

Double-click `index.html` (or open it in your browser). Everything works from `file://`.

**Option 2 — local preview server** (Node.js, no install needed)

```bash
npm start
# → http://localhost:3000
```

`server.js` is a small zero-dependency static file server with a MIME map and path-traversal protection. Use another port with `PORT=8080 npm start` (PowerShell: `$env:PORT=8080; npm start`). `npm run dev` does the same thing.

---

## Project structure

```
porfolio/
├── index.html          # Main portfolio page (markup + inline SVG icon sprite + JSON-LD)
├── resume.html         # Standalone print-ready curriculum vitae (CV)
├── css/
│   └── styles.css      # All styles: design tokens, layout, components, responsive, print
├── js/
│   └── main.js         # Theme toggle, mobile menu, contact form, footer year
├── assets/
│   ├── favicon.svg     # Stamped terracotta "R" monogram
│   ├── photo.jpg       # Portrait photo used in the About card and résumé
│   └── og-image.png    # 1200×630 social sharing card
├── server.js           # Optional local preview server (zero dependencies)
├── package.json        # `npm start` / `npm run dev` → node server.js
└── README.md
```

---

## Personal info & where to update it

| Detail | Value | Where it appears |
| --- | --- | --- |
| Name | Rusell Jay L. Ching | `index.html`, `resume.html`, `assets/og-image.png` |
| Role | BS Information Technology Student | Meta tags, JSON-LD, hero, about card |
| School | Northern Bukidnon State College | Hero, about, experience, education, résumé, JSON-LD |
| Focus | Networking | Hero, about, skills, experience, education, résumé, JSON-LD |
| Email | `chingruselljay@gmail.com` | `index.html` (JSON-LD, quick facts, contact, form success), `js/main.js` (`EMAIL`), `resume.html` |
| Address | Kalugmanan, Manolo Fortich, Bukidnon | Quick facts, contact, résumé |
| LinkedIn | `https://www.linkedin.com/in/rusell-jay-ching-643b00456` | Hero and contact social buttons, JSON-LD `sameAs`, résumé header |
| Photo | `assets/photo.jpg` | Hero polaroid and About quick-facts card (`index.html`), résumé header (`resume.html`), `assets/og-image.png` |

- **Email in JavaScript** — `var EMAIL = 'chingruselljay@gmail.com'` near the top of `js/main.js` is used by the contact form's `mailto:` link. If you change the email, update the visible links in `index.html` and `resume.html` too.
- **Social links** — the hero and contact "Quick links" rows show LinkedIn, email and résumé buttons (the LinkedIn icon is `#i-linkedin` in `index.html`'s SVG sprite; its URL also appears in the JSON-LD `sameAs` field and the résumé header). No GitHub URL was provided, so there is no GitHub button yet; to add one, re-add an `#i-github` symbol to the sprite and copy the LinkedIn button markup pointing at your GitHub profile.
- **Projects** — only one real project is listed: this portfolio. When you complete another project, add an `<article class="project-card">` inside `#work .projects-grid--single` in `index.html` (and remove the `projects-grid--single` class so cards sit in two columns).
- **Education / experience** — all entries come from Rusell's CV and real practice. Update them as new milestones happen.

---

## Customizing

### Text & sections

All copy lives directly in `index.html`, grouped by section with HTML comments:

| Section | Anchor | What to edit |
| --- | --- | --- |
| Hero | `#home` | Headline, intro paragraph, buttons, availability badge, social buttons |
| About | `#about` | Bio paragraphs and the "Quick facts" card (photo, name, location, email, focus, school, status) |
| Skills | `#skills` | Four groups: title, one-line description and tag list |
| Work | `#work` | Project cards (see below) |
| Experience | `#experience` | Timeline items: role, dates, organization, bullets, tags |
| Education | `#education` | School / learning cards: dates, title, organization, note |
| Contact | `#contact` | Intro text, email, location, quick links and form |
| Footer | — | Tagline, quick links, copyright |

### Projects

Each project is one `<article class="project-card">` inside `#work .projects-grid` in `index.html`:

```html
<article class="project-card">
  <p class="project-meta"><span class="project-cat">Category</span><span aria-hidden="true">·</span><span>2026</span></p>
  <h3>Project name</h3>
  <p class="project-desc">One or two sentences about what it is and why it matters.</p>
  <ul class="tag-list" aria-label="Technologies used">
    <li>HTML5</li><li>CSS3</li>
  </ul>
  <details class="project-more">
    <summary>Highlights</summary>
    <ul>
      <li>First achievement or detail.</li>
      <li>Second achievement or detail.</li>
    </ul>
  </details>
</article>
```

Add or remove cards freely. `resume.html` is a CV snapshot (personal information and education) and does not list projects.

### Colors & typography

All colors, radii, shadows and fonts are CSS custom properties at the top of `css/styles.css`:

- `:root, [data-theme="light"] { … }` — warm paper theme (default)
- `[data-theme="dark"] { … }` — dark ink theme

The look is intentionally hand-made: paper grain, ink (`--ink`) borders, slightly irregular corners (`--wobble`), offset print shadows (`--shadow`), highlighter-marked tags (`--highlight`), wavy hover underlines and handwritten notes. Change `--accent`, `--bg`, `--surface`, `--heading`, `--ink`, etc., and the whole site follows. If you change `--bg`, also update the matching values in `index.html` (`<meta name="theme-color" content="#f7f1e5">`) and in `js/main.js` (`THEME_COLORS`), which keep the browser toolbar and inline theme script in sync. The inline script in `index.html` and `js/main.js` both use the `rc-theme` storage key. `resume.html` keeps its own small set of matching colors at the top of its `<style>` block.

Fonts load from Google Fonts in the `<head>` of `index.html` and `resume.html`: **Fraunces** (serif headings and italic accent words), **Karla** (body) and **Caveat** (handwritten labels, dates, captions and notes). Without a network connection they fall back to system fonts.

### Contact form

There is no backend. On a valid submit, `js/main.js` opens a `mailto:` link to the `EMAIL` constant with the subject and message pre-filled and shows a notice — it doesn't claim the message was sent.

To connect a real form service (Formspree, Basin, Netlify Forms, your own API), replace the `window.location.href = 'mailto:…'` line in the `submit` handler of `js/main.js` with a `fetch()` to your endpoint and adjust the success/error messaging. Field IDs: `#cf-name`, `#cf-email`, `#cf-message`.

### Résumé & social image

`resume.html` is a standalone, print-optimized page laid out like Rusell's CV: a centered "Curriculum Vitae" heading, name/address/email/LinkedIn with photo, then **Personal Information** (age, sex, birthday, religion, civil status) and **Educational Background** (Elementary, Secondary, Tertiary with school, location and school year). It prints on a single A4 page. Edit its markup directly; the "Download PDF" button simply calls `window.print()` (choose **Save as PDF** in the print dialog). Links to it appear in the hero, the About card, the contact section and the footer.

`assets/og-image.png` is a 1200×630 social card featuring the name, role, focus and photo. If you change the name, photo or styling, regenerate it with any image editor or by screenshotting a 1200×630 HTML card in a browser. `og:image` and `twitter:image` currently use the relative path `assets/og-image.png`; once the site is deployed, replace them with the full absolute URL (and add `og:url`) for the best previews on social platforms.

---

## Deployment

The site is fully static — there is no build command or output directory.

### GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo: **Settings → Pages → Build and deployment** → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)`.
3. It publishes at `https://<user>.github.io/<repo>/`. All internal links are relative, so it works from a subpath. Update `og:image` and `twitter:image` with your full URL.

### Netlify

- **Drag & drop:** drop this folder onto <https://app.netlify.com/drop>.
- **Git-connected:** create a site from the repo, leave the build command empty and set the publish directory to `.` (or `/`).
- **CLI:** `npx netlify-cli deploy --prod --dir .`

### Other hosts

Upload `index.html`, `resume.html`, `css/`, `js/` and `assets/` to Cloudflare Pages, Vercel, Render, S3 or any static host. `server.js`, `package.json` and `README.md` are only for local preview and documentation.

---

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `<h1>`, and a skip-to-content link.
- All controls are real buttons, links or form fields with visible `:focus-visible` styles. The mobile menu closes on link click, `Escape`, outside click and when resized to desktop.
- Form errors are announced inline (`aria-live="polite"`, `aria-invalid`) and focus moves to the first invalid field.
- `prefers-reduced-motion: reduce` disables smooth scrolling and transitions.
- No tracking, no third-party scripts and no JavaScript frameworks. The only external requests are Google Fonts and links the visitor chooses to open.
- Tested in headless Chrome at desktop, tablet and phone widths in both themes.

---

## Content note

Everything on this site is intentionally simple and honest: coursework, self-directed practice and one real project (this portfolio). No jobs, certifications, client work or skill percentages are invented.

© 2026 Rusell Jay L. Ching.
