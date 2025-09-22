// Smooth scroll indicator functionality
document.addEventListener('DOMContentLoaded', function() {
    const scrollIndicator = document.getElementById('scrollIndicator');
    
    // Hide/show scroll indicator based on scroll position
    function handleScroll() {
        const scrollY = window.scrollY;
        if (scrollIndicator) {
            if (scrollY < 100) {
                scrollIndicator.style.opacity = '1';
            } else {
                scrollIndicator.style.opacity = '0';
            }
        }
    }
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Enhanced logo hover effects
    const logoElements = document.querySelectorAll('.logo-text, .hero-logo, .footer-logo');
    logoElements.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 25px hsla(267, 83%, 58%, 1), 0 0 35px hsla(195, 100%, 45%, 0.5)';
            this.style.transform = 'scale(1.05)';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.textShadow = '';
            this.style.transform = '';
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (this.classList.contains('btn-hero')) {
                this.style.boxShadow = '0 0 40px hsla(280, 100%, 70%, 0.6)';
            } else if (this.classList.contains('btn-neon')) {
                this.style.boxShadow = '0 0 30px hsla(267, 83%, 58%, 0.5)';
            } else if (this.classList.contains('btn-ghost-neon')) {
                this.style.boxShadow = '0 0 30px hsla(267, 83%, 58%, 0.5)';
            }
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            if (this.classList.contains('btn-hero')) {
                this.style.boxShadow = '0 0 30px hsla(267, 83%, 58%, 0.5)';
            } else if (this.classList.contains('btn-neon')) {
                this.style.boxShadow = '0 0 30px hsla(280, 100%, 70%, 0.6)';
            } else if (this.classList.contains('btn-ghost-neon')) {
                this.style.boxShadow = 'none';
            }
            this.style.transform = '';
        });
    });
    
    // Mobile menu functionality (basic implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'hsla(240, 15%, 6%, 0.95)';
            navMenu.style.flexDirection = 'column';
            navMenu.style.padding = '1rem';
            navMenu.style.backdropFilter = 'blur(12px)';
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slide-in 0.6s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.hero-brand, .hero-title, .hero-subtitle, .hero-buttons, .hero-stats');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Initialize scroll indicator
    handleScroll();
});

// Additional particle effect enhancement (optional)
function createParticles() {
    const particlesContainer = document.querySelector('.particles-bg');
    if (!particlesContainer) return;
    
    // This is a placeholder for more advanced particle effects
    // You could add dynamic particle generation here if needed
}

// Initialize particles on load
window.addEventListener('load', createParticles);