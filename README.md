# Tamang Anish · Portfolio

Personal portfolio of **Tamang Anish**, computer engineering student at Gachon University.

**Live site:** https://anish123619.github.io/portfolio/

## What's inside

| Section | What it shows |
| --- | --- |
| Hero | Name, a typing effect, quick links and stats |
| About | Background, focus and current status |
| Featured: Gaze | The team real-time chat app (Firebase + WebRTC), my role and a screenshot gallery |
| More projects | 14 live projects with filters and search |
| Skills | Languages, front-end, real-time and data, tools and quality |
| Journey | Week-by-week timeline of the semester |
| Contact | Email, LinkedIn and GitHub |

## Built with

- **React** (function components, props, `useState`, `useEffect`) and **Vite**
- All content lives in one data file (`app/src/data.js`), and the page is drawn from it with `.map()`
- Custom hooks for the scroll reveal and the count-up stats
- The original CSS and images, unchanged
- **GitHub Pages** for hosting

## Accessibility

- Skip link, visible keyboard focus, `aria-expanded` on the menu, `aria-pressed` on filter and gallery buttons, and a live result count
- Every image has alt text, and every input has a label
- Respects `prefers-reduced-motion`: animations, typing and count-ups turn off
- Custom 404 page

## Project structure

```
portfolio/
├── app/                      # React source (Vite)
│   ├── public/               # css, images, 404 page, favicon (copied as they are)
│   └── src/
│       ├── components/       # Topbar, Hero, About, Gaze, Projects, Skills, Journey, Contact, Footer
│       ├── data.js           # All the content
│       ├── hooks.js          # useReveal, useCountUp
│       ├── asset.js
│       ├── App.jsx
│       └── main.jsx
└── index.html, css/, js/, images/   # The original static version, kept as a backup
```

## Run locally

```
git clone https://github.com/anish123619/portfolio.git
cd portfolio/app
npm install
npm run dev
# open http://localhost:5173/portfolio/
```

## Deploy

```
cd app
npm run build
npx gh-pages -d dist
```

GitHub Pages serves the `gh-pages` branch.

## Contact

- Email: tamanganish296@gmail.com
- LinkedIn: https://www.linkedin.com/in/anish-tamang-909101370/
- GitHub: https://github.com/anish123619

## Related

- Course repository with all weekly work: https://github.com/anish123619/web-programming
- Course portfolio page: https://anish123619.github.io/web-programming/

&copy; 2026 Tamang Anish