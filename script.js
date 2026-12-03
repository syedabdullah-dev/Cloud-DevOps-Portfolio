// Mobile Navigation
const menuButton = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuButton.addEventListener('click', () => {
    const opened = navLinks.classList.toggle('open');

    menuButton.setAttribute(
        'aria-expanded',
        String(opened)
    );
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    });
});

// Automatically update copyright year
document.getElementById('year').textContent =
    new Date().getFullYear();

// Highlight active navigation section
const sections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            document.querySelectorAll('.nav-links a').forEach(link => {

                link.classList.toggle(
                    'active',
                    link.getAttribute('href') ===
                    '#' + entry.target.id
                );

            });

        });

    }, {
        rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => observer.observe(section));
}

console.log("Syed Abdullah Portfolio Loaded Successfully!");