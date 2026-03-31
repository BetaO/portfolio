// ========================================
// PORTFOLIO - INTERACTIVE FEATURES
// ========================================

// ========================================
// HAMBURGER MENU TOGGLE
// ========================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when nav link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========================================
// SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ========================================
// NAVBAR BACKGROUND ON SCROLL
// ========================================

const navbar = document.querySelector('.navbar');
const scrollThreshold = 50;

window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ========================================
// SKILL TAGS ANIMATION
// ========================================

const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
    tag.style.opacity = '0';
    tag.style.animation = `fadeIn 0.5s ease ${index * 0.1}s forwards`;
});

// Add fadeIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// ACTIVE NAV LINK INDICATOR
// ========================================

window.addEventListener('scroll', () => {
    let current = '';

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-light)';
        }
    });
});

// ========================================
// SCROLL TO TOP FUNCTIONALITY
// ========================================

let scrollToTopButton = null;

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        if (!scrollToTopButton) {
            createScrollToTopButton();
        }
        scrollToTopButton.style.opacity = '1';
        scrollToTopButton.style.pointerEvents = 'auto';
    } else if (scrollToTopButton) {
        scrollToTopButton.style.opacity = '0';
        scrollToTopButton.style.pointerEvents = 'none';
    }
});

function createScrollToTopButton() {
    scrollToTopButton = document.createElement('button');
    scrollToTopButton.innerHTML = '↑';
    scrollToTopButton.className = 'scroll-to-top';
    scrollToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #00d4ff, #667eea);
        color: #0a0a14;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        font-weight: bold;
    `;

    scrollToTopButton.addEventListener('mouseover', () => {
        scrollToTopButton.style.transform = 'scale(1.1)';
    });

    scrollToTopButton.addEventListener('mouseout', () => {
        scrollToTopButton.style.transform = 'scale(1)';
    });

    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.body.appendChild(scrollToTopButton);
}

// ========================================
// CONTACT FORM HANDLING (Optional)
// ========================================

// Example: You can add form submission handling here if needed
// For now, email/phone links are directly in HTML

// ========================================
// PROJECT CARD CLICK HANDLING
// ========================================

projectCards.forEach(card => {
    const projectLink = card.querySelector('.project-link');

    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ========================================
// CTA BUTTON RIPPLE EFFECT
// ========================================

const ctaButton = document.querySelector('.cta-button');

ctaButton.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = ctaButton.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = (e.clientX - rect.left - size / 2) / 1;
    const y = (e.clientY - rect.top - size / 2) / 1;

    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;

    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;

    if (!document.querySelector('style[data-ripple]')) {
        rippleStyle.setAttribute('data-ripple', 'true');
        document.head.appendChild(rippleStyle);
    }

    ctaButton.style.position = 'relative';
    ctaButton.style.overflow = 'hidden';
    ctaButton.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
});

// ========================================
// PAGE LOAD ANIMATION
// ========================================

window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.6s ease';
});

// ========================================
// TOOLTIP FUNCTIONALITY
// ========================================

const skillTags_ = document.querySelectorAll('.skill-tag');
skillTags_.forEach(tag => {
    tag.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
    });

    tag.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// ========================================
// DARK MODE TOGGLE (Optional Enhancement)
// ========================================

// You can add a dark/light mode toggle here in the future
// For now, the portfolio defaults to dark mode

// ========================================
// CONSOLE WELCOME MESSAGE
// ========================================

console.log('%c Welcome to My Portfolio! ', 'background: #00d4ff; color: #0a0a14; font-size: 16px; font-weight: bold; padding: 10px;');
console.log('%c Made with HTML, CSS & JavaScript ', 'color: #667eea; font-size: 12px; font-weight: bold;');
console.log('%c Interested in my code? Feel free to explore! ', 'color: #a0a0a0; font-size: 11px;');
