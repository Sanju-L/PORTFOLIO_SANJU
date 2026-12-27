document.addEventListener('DOMContentLoaded', () => {
    const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
    const links = $$('.nav-link'), menu = $('#navLinks'), toggle = $('#navToggle');
    toggle.addEventListener('click', () => menu.classList.toggle('active'));
    links.forEach(l => l.addEventListener('click', () => menu.classList.remove('active')));

    const spy = () => {
        let id = 'home';
        $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < 200) id = s.id; });
        links.forEach(l => l.classList.toggle('active', l.dataset.section === id));
    };
    addEventListener('scroll', spy, { passive: true });

    $$('.skill-progress').forEach(b => b.style.width = b.dataset.width + '%');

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

    const track = $('#testimonialsTrack');
    [['#testimonialPrev', -1], ['#testimonialNext', 1]].forEach(([id, dir]) =>
        $(id).addEventListener('click', () => track.scrollBy({ left: dir * 380, behavior: 'smooth' })));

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
