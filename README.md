# Tamang Anish · Portfolio

Personal portfolio of **Tamang Anish**, computer engineering student at Gachon University.

**🔗 Live site:** https://anish123619.github.io/portfolio/

![Portfolio preview](images/og-anish.jpg)

## What's inside

| Section | What it shows |
|---|---|
| **Hero** | Name, a short intro with a typing effect, quick links and stats |
| **About** | Background, focus and current status |
| **Featured: Gaze** | Our Team 12 real-time chat app (Firebase + WebRTC), my role, key features and a screenshot gallery |
| **More projects** | 14 live projects (React, public APIs, JavaScript, accessibility and deployment) with **filters** and **search** |
| **Skills** | Languages, front-end, real-time and data, tools and quality |
| **Journey** | Week-by-week timeline of the semester |
| **Contact** | Email, LinkedIn and GitHub |

## Featured project: Gaze

A real-time chat web app built by a team of five: messaging, voice and video calls, stories, polls and themes.
I built the **real-time chat and social features**: chats, the chat list, people search, groups, stories, polls and notes.

- Live app: https://anish123619.github.io/web-programming/team-project/team-project.html
- Source and README: https://github.com/anish123619/web-programming/tree/main/team-project

## Built with

- **HTML5** with semantic sections (`header`, `nav`, `main`, `section`, `footer`)
- **CSS3**: custom properties, Grid and Flexbox, `clip-path` shapes, responsive breakpoints at 900, 760 and 480 px
- **Vanilla JavaScript** (no libraries): mobile menu, scroll reveal, active-section highlighting, typing effect, count-up stats, screenshot gallery, project filter and search
- **GitHub Pages** for hosting

## Accessibility and performance

- Skip link, visible keyboard focus, `aria-expanded` on the menu, `aria-pressed` on filter and gallery buttons, and a live result count
- Every image has alt text, and every input has a label
- Respects **prefers-reduced-motion**: animations, typing and count-ups turn off
- Works without JavaScript: all content and links are in the HTML, and JavaScript only adds interactions
- Images are compressed WebP, and screenshots load lazily
- Custom **404 page** in the same style

## Project structure

```
portfolio/
├── index.html          # The whole page
├── 404.html            # Custom "page not found"
├── favicon.svg         # TA logo
├── css/
│   └── style.css       # All styles (theme variables at the top)
├── js/
│   └── main.js         # Interactions (progressive enhancement)
└── images/
    ├── anish.webp      # Profile photo
    ├── og-anish.jpg    # Social preview image
    └── gaze/           # Gaze screenshots (WebP)
```

## Run locally

```bash
git clone https://github.com/anish123619/portfolio.git
cd portfolio
python -m http.server 8000
# open http://localhost:8000
```

## Contact

- Email: [tamanganish296@gmail.com](mailto:tamanganish296@gmail.com)
- LinkedIn: https://www.linkedin.com/in/anish-tamang-909101370/
- GitHub: https://github.com/anish123619

## Related

- Course repository with all weekly work: https://github.com/anish123619/web-programming
- Course portfolio page: https://anish123619.github.io/web-programming/

---

© 2026 Tamang Anish
