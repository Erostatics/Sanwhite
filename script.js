document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scrolling für die Navigations-Links
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // Offset für die fixierte Navigationsleiste
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Scroll-Effekt für die Navigationsbar (wird beim Scrollen leicht transparent)
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'white';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Kleiner "Fade-In" Effekt für die Speisekarten-Kategorien
    const menuCategories = document.querySelectorAll('.menu-category');
    
    const fadeInOnScroll = () => {
        menuCategories.forEach(category => {
            const rect = category.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50) {
                category.style.opacity = '1';
                category.style.transform = 'translateY(0)';
            }
        });
    };

    // Initiales Styling für den Effekt
    menuCategories.forEach(cat => {
        cat.style.opacity = '0';
        cat.style.transform = 'translateY(20px)';
        cat.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // Einmal beim Laden prüfen
});
