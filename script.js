document.addEventListener('DOMContentLoaded', () => {
    const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
    const links = $$('.nav-link'), menu = $('#navLinks'), toggle = $('#navToggle');
    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('active');
        toggle.classList.toggle('active', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.forEach(l => l.addEventListener('click', () => {
        menu.classList.remove('active');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
    }));
    toggle.setAttribute('aria-expanded', 'false');

    const navbar = $('#navbar');
    const updateNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 24);
    addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    const spy = () => {
        let id = 'home';
        $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < 200) id = s.id; });
        links.forEach(l => l.classList.toggle('active', l.dataset.section === id));
    };
    addEventListener('scroll', spy, { passive: true });

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const countUp = el => {
        const end = parseInt(el.textContent), plus = el.textContent.includes('+') ? '+' : '';
        const t0 = performance.now();
        const step = t => {
            const p = Math.min((t - t0) / 1200, 1);
            el.textContent = Math.round(end * p) + plus;
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const seen = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        seen.unobserve(el);
        el.style.animationDelay = i * 90 + 'ms';
        el.classList.add('in');
        const bar = el.querySelector('.skill-progress');
        if (bar) bar.style.width = bar.dataset.width + '%';
        const num = el.querySelector('strong');
        if (num && !calm) countUp(num);
        // drop the reveal classes afterwards so hover effects work normally
        setTimeout(() => el.classList.remove('reveal', 'in'), 900 + i * 90);
    }), { threshold: 0.15 });
    $$('.section-header, .about-content > *, .stat, .portfolio-card, .experience-card, .skills-info, .skill-item, .contact-card, .contact-form')
        .forEach(el => { el.classList.add('reveal'); seen.observe(el); });

    $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
        $$('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        $$('.portfolio-card').forEach(c => c.classList.toggle('hidden',
            btn.dataset.filter !== 'all' && c.dataset.category !== btn.dataset.filter));
    }));

    const box = $('#lightbox'), boxImg = $('#lightboxImg');
    const close = () => { box.classList.remove('active'); document.body.style.overflow = ''; };
    window.openLightbox = btn => {
        const img = btn.closest('.card-image').querySelector('img');
        boxImg.src = img.src; boxImg.alt = img.alt;
        box.classList.add('active'); document.body.style.overflow = 'hidden';
    };
    box.addEventListener('click', e => { if (e.target !== boxImg) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalContent = submitBtn.innerHTML;

        // Animate button
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        // Collect form data
        const formData = new FormData(contactForm);

        // Submit to Google Forms via fetch (no-cors to prevent redirect)
        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            mode: 'no-cors'
        }).then(() => {
            submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
            submitBtn.style.background = '#059669';

            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2500);
        }).catch(() => {
            submitBtn.innerHTML = '<span>Error! Try Again</span><i class="fas fa-exclamation-triangle"></i>';
            submitBtn.style.background = '#dc2626';

            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 2500);
        });
    });
});
