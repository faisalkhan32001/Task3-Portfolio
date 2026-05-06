# Faisal Khan — Personal Portfolio

A responsive, single-page personal website built for the **LimeLightR Web Development Internship** task.
Customised from a Bootstrap base into a hand-coded warm-minimal editorial design.

## Live sections (5)

1. **Hero / About** — introduction, photo, personal stats
2. **Skills** — tools and languages I've worked with
3. **Projects** — coursework + self-driven builds
4. **Academics** — schooling timeline (Sargodhian Spirit Trust → University of Debrecen → next)
5. **Favourites** — activities, foods, sports, films

A contact section closes the page (email + LinkedIn + location).

## Tech

- HTML5, CSS3 (custom design system, CSS variables)
- Vanilla JavaScript (mobile menu, scroll reveals, active-link tracking)
- Bootstrap 5 (grid system only)
- Google Fonts: **Fraunces** (display serif), **Inter Tight** (sans), **JetBrains Mono** (mono)

## Responsive design

- Mobile-first
- Breakpoints handled via Bootstrap grid + custom media queries (≤ 991px tablet, ≤ 767px mobile, ≤ 380px small phones)
- Tested across phone, tablet and desktop viewports
- Reduced-motion support via `prefers-reduced-motion`
- Accessible focus states, semantic landmarks, proper alt text

## How to run locally

Just open `index.html` in any modern browser — no build step needed.

```bash
# or, optionally, serve it with a tiny static server:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## File structure

```
faisal-portfolio/
├── index.html
├── README.md
└── assets/
    ├── faisal.jpg
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## Author

**Faisal Khan**
BSc Computer Science · University of Debrecen · 2021–2026
[Faisalkhan32001@gmail.com](mailto:Faisalkhan32001@gmail.com) ·
[LinkedIn](https://www.linkedin.com/in/FaisalKhan)
Debrecen, Hungary

---

Built April 2026 · LimeLightR Internship task
