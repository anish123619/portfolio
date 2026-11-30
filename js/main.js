// Tamang Anish · Portfolio interactions
// Everything here is progressive: the page works fully without JavaScript.
(function () {
    'use strict';

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('js');

    /* ---------- Footer year ---------- */
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- Mobile menu ---------- */
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('siteNav');

    function setMenu(open) {
        nav.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
        nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
        });
    }

    /* ---------- Highlight the current section in the nav ---------- */
    const links = [...document.querySelectorAll('#siteNav a[href^="#"]')];
    const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
        const navObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                links.forEach(a => {
                    const current = a.getAttribute('href') === '#' + entry.target.id;
                    a.classList.toggle('is-current', current);
                    if (current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => navObserver.observe(s));
    }

    /* ---------- Reveal sections on scroll ---------- */
    const reveals = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        reveals.forEach(el => el.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        reveals.forEach(el => revealObserver.observe(el));
    }

    /* ---------- Typing effect in the hero ---------- */
    const typed = document.getElementById('typed');
    const phrases = [
        'I build real-time web apps.',
        'I turn APIs into useful interfaces.',
        'I write React components.',
        'I care about accessibility and speed.'
    ];
    if (typed && !reduceMotion) {
        let p = 0, i = phrases[0].length, deleting = true;
        const tick = () => {
            const word = phrases[p];
            typed.textContent = word.slice(0, i);
            if (deleting) {
                i--;
                if (i < 0) { deleting = false; p = (p + 1) % phrases.length; i = 0; }
                setTimeout(tick, i < 0 ? 300 : 28);
            } else {
                i++;
                if (i > phrases[p].length) { deleting = true; i = phrases[p].length; setTimeout(tick, 2200); return; }
                setTimeout(tick, 55);
            }
        };
        setTimeout(tick, 2600);
    }

    /* ---------- Count-up stats ---------- */
    const counters = document.querySelectorAll('[data-count]');
    if (!reduceMotion && 'IntersectionObserver' in window) {
        const countObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = Number(el.dataset.count);
                const start = performance.now();
                const step = now => {
                    const t = Math.min((now - start) / 900, 1);
                    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
                    if (t < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
                countObserver.unobserve(el);
            });
        }, { threshold: 0.6 });
        counters.forEach(el => countObserver.observe(el));
    }

    /* ---------- Gaze screenshot gallery ---------- */
    const mainImg = document.getElementById('galleryMain');
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(btn => {
        btn.addEventListener('click', () => {
            thumbs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('is-active');
            btn.setAttribute('aria-pressed', 'true');
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = btn.dataset.src;
                mainImg.alt = btn.dataset.alt;
                mainImg.style.opacity = '1';
            }, reduceMotion ? 0 : 150);
        });
    });

    /* ---------- Project filter + search ---------- */
    const cards = [...document.querySelectorAll('#cards .card')];
    const filterBtns = document.querySelectorAll('.filter');
    const search = document.getElementById('projectSearch');
    const count = document.getElementById('resultCount');
    const empty = document.getElementById('emptyState');
    let activeFilter = 'all';

    function applyFilters() {
        const q = (search ? search.value : '').trim().toLowerCase();
        let shown = 0;
        cards.forEach(card => {
            const tags = card.dataset.tags.split(' ');
            const matchesFilter = activeFilter === 'all' || tags.includes(activeFilter);
            const matchesSearch = !q || card.textContent.toLowerCase().includes(q);
            const visible = matchesFilter && matchesSearch;
            card.hidden = !visible;
            if (visible) shown++;
        });
        count.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}`;
        empty.hidden = shown !== 0;
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activeFilter = btn.dataset.filter;
            filterBtns.forEach(b => {
                const on = b === btn;
                b.classList.toggle('is-active', on);
                b.setAttribute('aria-pressed', String(on));
            });
            applyFilters();
        });
    });
    if (search) search.addEventListener('input', applyFilters);
    if (count) applyFilters();
})();
