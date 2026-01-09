// Function to scroll to specific sections
function scrollToSection(id) {
    const element = document.getElementById(id);
    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
    });
}

// Particle Background Creation
function createParticles() {
    const section = document.body;
    const particleContainer = document.createElement('div');
    particleContainer.id = 'particles-js';
    section.appendChild(particleContainer);

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random positioning
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: #85b7d3;
            border-radius: 50%;
            opacity: ${Math.random()};
            box-shadow: 0 0 10px #85b7d3;
            z-index: -1;
        `;
        particleContainer.appendChild(particle);
    }
}

// Run particle generation on load
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    
    // Add scroll reveal effect
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .glass-card, .hero-content').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "all 0.8s ease-out";
        observer.observe(el);
    });
});