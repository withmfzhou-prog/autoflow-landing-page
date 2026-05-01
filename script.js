// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');

    btn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
        if (nav.style.display === 'flex') {
            nav.style.position = 'absolute';
            nav.style.top = '64px';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.background = '#fff';
            nav.style.flexDirection = 'column';
            nav.style.padding = '16px 24px';
            nav.style.borderBottom = '1px solid #e5e7eb';
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            nav.style.display = 'none';
        });
    });
});
