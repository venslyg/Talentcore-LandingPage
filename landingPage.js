// Mobile Hamburger Menu
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('is-active');
    
    // Animate bars
    const bars = menuToggle.querySelectorAll('.bar');
    if(navLinks.classList.contains('active')) {
        bars[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
        bars[1].style.opacity = "0";
        bars[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
    } else {
        bars[0].style.transform = "none";
        bars[1].style.opacity = "1";
        bars[2].style.transform = "none";
    }
});

// Preloader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    // Start fading out
    loader.style.opacity = '0';
    // Remove from DOM after transition
    setTimeout(() => {
        loader.style.display = 'none';
    }, 500);
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const bars = menuToggle.querySelectorAll('.bar');
        bars[0].style.transform = "none";
        bars[1].style.opacity = "1";
        bars[2].style.transform = "none";
    });
});

// FAQ Accordion logic
document.querySelectorAll('.faq-btn').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        item.classList.toggle('active');
        const icon = button.querySelector('i');
        icon.classList.toggle('fa-plus');
        icon.classList.toggle('fa-minus');
    });
});

// Particle System
function createParticles() {
    const container = document.getElementById('particles-js');
    if (!container) return;
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.style.cssText = `
            position: absolute; width: 2px; height: 2px;
            background: #85b7d3; border-radius: 50%;
            top: ${Math.random() * 100}%; left: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.6}; z-index: -1;
        `;
        container.appendChild(p);
    }
}

// Smooth Scrolling with Offset
function scrollToSection(id) {
    const element = document.getElementById(id);
    const offset = 75;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Run on load
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    
    // Reveal animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .glass-card, .contact-card').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        observer.observe(el);
    });
});