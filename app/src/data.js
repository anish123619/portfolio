const SITE = 'https://anish123619.github.io/web-programming/';
const REPO = 'https://github.com/anish123619/web-programming/';

export const EMAIL = 'tamanganish296@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/anish-tamang-909101370/';
export const GITHUB = 'https://github.com/anish123619';
export const GAZE_LIVE = SITE + 'team-project/team-project.html';
export const GAZE_SOURCE = REPO + 'tree/main/team-project';

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'gaze', label: 'Gaze' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'react-lab', label: 'React Lab' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact', cta: true },
];

export const ticker = [
  'OPEN TO INTERNSHIPS',
  'REAL-TIME APPS WITH FIREBASE & WEBRTC',
  'REACT · JAVASCRIPT · APIS',
  'GACHON UNIVERSITY',
  'ACCESSIBLE · RESPONSIVE · FAST',
];

export const phrases = [
  'I build real-time web apps.',
  'I turn APIs into useful interfaces.',
  'I write React components.',
  'I care about accessibility and speed.',
];

export const facts = [
  { label: 'Studying', value: 'Computer Engineering' },
  { label: 'University', value: 'Gachon University, Korea' },
  { label: 'Focus', value: 'Front-end & real-time web' },
  { label: 'Status', value: 'Open to internships', dot: true },
];

export const gaze = {
  badge: 'TEAM 12 PROJECT · 5 MEMBERS',
  title: 'Gaze: real-time chat, calls, stories and polls',
  intro:
    'A full chat web app that runs in the browser on phones and laptops. Friends can message each other, make voice and video calls, share 24-hour stories, run polls in groups and personalise the app with themes, all synced live through Firebase.',
  roleTitle: 'My role: real-time chat & social features',
  roleText:
    'I built the messaging system and social side of the app: chats and the chat list, friends and people search, groups, stories, polls and notes (`chat.js`, `chat-list.js`, `people.js`, `groups.js`, `stories.js`, `polls.js`, `notes.js`).',
  features: [
    'Live 1-to-1 and group messaging with photos and voice messages',
    'Voice & video calls with WebRTC',
    '24-hour stories with viewers, plus polls in group chats',
    'Friend requests protected by Firebase security rules',
    '5 themes, dark mode, profile and settings',
  ],
  techs: ['Firebase Auth', 'Realtime Database', 'WebRTC', 'JavaScript', 'Bootstrap 4', 'GitHub Pages'],
};

export const shots = [
  { src: 'images/gaze/chat.webp', alt: 'Gaze chat screen with messages', label: 'Chat' },
  { src: 'images/gaze/call.webp', alt: 'Gaze video call screen', label: 'Call' },
  { src: 'images/gaze/story.webp', alt: 'Gaze story viewer', label: 'Story' },
  { src: 'images/gaze/poll.webp', alt: 'A poll inside a Gaze group chat', label: 'Poll' },
  { src: 'images/gaze/profile.webp', alt: 'Gaze profile page', label: 'Profile' },
];

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'react', label: 'React' },
  { id: 'api', label: 'APIs' },
  { id: 'js', label: 'JavaScript' },
  { id: 'quality', label: 'Quality & deploy' },
];

export const projects = [
  {
    id: 1,
    meta: 'WEEK 12 · REACT STATE',
    title: 'Interactive Shopping Cart',
    desc: 'Product list and cart built with `useState`: add and remove items, change quantities and see the total update instantly.',
    tags: ['react'],
    techs: ['React', 'useState', 'Vite'],
    live: SITE + 'shopping-cart/dist/index.html',
    code: REPO + 'tree/main/shopping-cart',
  },
  {
    id: 2,
    meta: 'WEEK 12 · REACT EFFECTS',
    title: 'Weather Dashboard',
    desc: 'Search any city and see its current weather, using `useEffect` with the Open-Meteo geocoding and forecast APIs.',
    tags: ['react', 'api'],
    techs: ['React', 'useEffect', 'Open-Meteo API'],
    live: SITE + 'shopping-cart/dist/index.html#weather',
    code: REPO + 'tree/main/shopping-cart/src/weather',
  },
  {
    id: 3,
    meta: 'WEEK 12 · REACT EFFECTS',
    title: 'GitHub User Lookup',
    desc: 'Type a username to fetch a GitHub profile and its stats from the GitHub REST API, with loading and error states.',
    tags: ['react', 'api'],
    techs: ['React', 'GitHub API', 'fetch'],
    live: SITE + 'shopping-cart/dist/index.html#github',
    code: REPO + 'tree/main/shopping-cart/src/github',
  },
  {
    id: 4,
    meta: 'WEEK 13 · REACT FORMS',
    title: 'Multi-Step Registration',
    desc: 'A registration wizard built from controlled components, with validation on each step before you can continue.',
    tags: ['react'],
    techs: ['React', 'Forms', 'Validation'],
    live: SITE + 'shopping-cart/dist/index.html#wizard',
    code: REPO + 'tree/main/shopping-cart/src/forms',
  },
  {
    id: 5,
    meta: 'WEEK 13 · REACT FORMS',
    title: 'Course Feedback Form',
    desc: 'A controlled feedback form with star ratings and validation, plus a student profile editor from the same week.',
    tags: ['react'],
    techs: ['React', 'Controlled inputs'],
    live: SITE + 'shopping-cart/dist/index.html#feedback',
    code: REPO + 'tree/main/shopping-cart/src/forms',
  },
  {
    id: 6,
    meta: 'WEEK 11 · REACT COMPONENTS',
    title: 'Student Card & Course Catalog',
    desc: 'Reusable React components that render a student ID card and a course catalog from data passed in as props.',
    tags: ['react'],
    techs: ['React', 'Components', 'Props'],
    live: SITE + 'student-card/dist/index.html',
    code: REPO + 'tree/main/student-card',
  },
  {
    id: 7,
    meta: 'WEEK 11 · REACT PROPS',
    title: 'Portfolio Gallery',
    desc: 'A project gallery made of small React components, each card filled from props.',
    tags: ['react'],
    techs: ['React', 'Props'],
    live: SITE + 'portfolio-gallery/build/index.html',
    code: REPO + 'tree/main/portfolio-gallery',
  },
  {
    id: 8,
    meta: 'WEEK 7 · FETCH API',
    title: 'Book Finder',
    desc: 'Search books by title or author with the Open Library API, with cover images and publishing details.',
    tags: ['api', 'js'],
    techs: ['JavaScript', 'Open Library API'],
    live: SITE + 'week07/book-finder.html',
    code: REPO + 'blob/main/week07/book-finder.html',
  },
  {
    id: 9,
    meta: 'WEEK 6 · FETCH API',
    title: 'Pokémon Explorer',
    desc: 'Look up any Pokémon and see its sprite, types, abilities and stats, fetched live from PokéAPI.',
    tags: ['api', 'js'],
    techs: ['JavaScript', 'PokéAPI'],
    live: SITE + 'week06/pokemon.html',
    code: REPO + 'blob/main/week06/pokemon.html',
  },
  {
    id: 10,
    meta: 'WEEK 6 · FETCH API',
    title: 'Country Explorer',
    desc: 'Browse and search countries by region, with flags, capitals and populations from a public countries API.',
    tags: ['api', 'js'],
    techs: ['JavaScript', 'REST API'],
    live: SITE + 'week06/country_explorer.html',
    code: REPO + 'blob/main/week06/country_explorer.html',
  },
  {
    id: 11,
    meta: 'WEEK 6 · FETCH API',
    title: 'Seoul Weather',
    desc: 'Current weather for Seoul from the Open-Meteo forecast API, one of my first projects with live data.',
    tags: ['api', 'js'],
    techs: ['JavaScript', 'Open-Meteo API'],
    live: SITE + 'week06/Seoul_weather.html',
    code: REPO + 'blob/main/week06/Seoul_weather.html',
  },
  {
    id: 12,
    meta: 'WEEK 5 · JAVASCRIPT',
    title: 'Grade Calculator',
    desc: 'Enter an exam score and get the letter grade instantly, with input checks for empty or out-of-range values.',
    tags: ['js'],
    techs: ['JavaScript', 'DOM'],
    live: SITE + 'week05/Grade-calculator.html',
    code: REPO + 'blob/main/week05/Grade-calculator.html',
  },
  {
    id: 13,
    meta: 'WEEK 9 · ACCESSIBILITY & PERFORMANCE',
    title: 'Accessibility & Lighthouse audits',
    desc: 'Accessibility fixes and scores, plus Lighthouse performance reports for Gaze and my personal site.',
    tags: ['quality'],
    techs: ['Accessibility', 'Lighthouse'],
    live: SITE + 'week09/week09-01/Accessibility-score.html',
    code: REPO + 'tree/main/week09',
  },
  {
    id: 14,
    meta: 'WEEK 10 · DEPLOYMENT',
    title: 'Custom 404 page',
    desc: 'A friendly "page not found" page deployed with GitHub Pages, part of the Git & deployment weeks.',
    tags: ['quality'],
    techs: ['GitHub Pages', 'Git'],
    live: SITE + 'week10/week10-02/Exercises.html',
    code: REPO + 'tree/main/week10',
  },
];

// "live projects" is computed: the 14 cards above plus Gaze
export const stats = [
  { value: projects.length + 1, label: 'live projects' },
  { value: 12, label: 'weeks of coursework' },
  { value: 6, label: 'public APIs used' },
  { value: 5, label: 'person team project' },
];

export const skills = [
  { title: 'Languages', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Python'] },
  { title: 'Front-end', items: ['React', 'Hooks: useState, useEffect', 'Vite', 'Bootstrap', 'Responsive design'] },
  { title: 'Real-time & data', items: ['Firebase Auth', 'Realtime Database', 'Security rules', 'WebRTC', 'REST APIs & fetch'] },
  { title: 'Tools & quality', items: ['Git & GitHub', 'GitHub Pages', 'Chrome DevTools', 'Lighthouse', 'Web accessibility'] },
];

export const journey = [
  { when: 'Weeks 2–4', title: 'HTML & CSS foundations', text: 'About 35 practice pages: semantic HTML, layout and styling.' },
  { when: 'Week 5', title: 'JavaScript basics', text: 'Counter, grade calculator and loops: events, variables and the DOM.' },
  { when: 'Weeks 6–7', title: 'Fetching real data', text: 'Six apps powered by public APIs, ending with the Book Finder.' },
  { when: 'Weeks 8–9', title: 'Challenges, accessibility & performance', text: 'Coding challenges, accessibility fixes and Lighthouse audits.' },
  { when: 'Week 10', title: 'Git, GitHub & deployment', text: 'Version control, a portfolio page and a custom 404 page on GitHub Pages.' },
  { when: 'Weeks 11–13', title: 'React', text: 'Components and props, state, effects and forms: carts, dashboards and wizards.' },
  { when: 'Team project', title: 'Gaze', text: 'A real-time chat app with calls, stories and polls, built by our team of five.', highlight: true },
];