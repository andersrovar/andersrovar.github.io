/* =========================================================================
   Site interactions, no libraries:
   - mobile navigation toggle
   - shadow under the navigation bar after scrolling
   - highlight of the section in view in the navigation
   - sections fade in when they scroll into view
   - the year in the footer
   ========================================================================= */

(function () {
    document.documentElement.classList.add('js');

    const nav = document.getElementById('nav');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const links = Array.from(menu.querySelectorAll('a[href^="#"]'));

    // ----- Mobile navigation -----
    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    links.forEach((link) => link.addEventListener('click', () => setMenu(false)));

    // ----- Navigation shadow -----
    function onScroll() {
        nav.classList.toggle('scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ----- Footer year -----
    document.getElementById('year').textContent = new Date().getFullYear();

    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
        return;
    }

    // ----- Active link -----
    const byId = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => link.classList.remove('active'));
                const link = byId.get(entry.target.id);
                if (link) link.classList.add('active');
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

    // ----- Scroll reveal -----
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            });
        },
        { threshold: 0.05 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();
