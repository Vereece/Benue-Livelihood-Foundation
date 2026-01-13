const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    navLinks.classList.toggle('active');
});

// Initialize Lightbox
lightbox.option({
    'resizeDuration': 200,
    'wrapAround': true,
    'alwaysShowNavOnTouchDevices': true
});

// Optional: Log gallery interactions (e.g., for analytics)
document.querySelectorAll('.gallery-item img').forEach(image => {
    image.addEventListener('click', (e) => {
        console.log(`Opened image: ${e.target.alt}`);
    });
});

