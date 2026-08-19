/**
 * Premium SaaS Portfolio - JavaScript
 * Micro-interactions, Animations, and Effects
 */

// ========================================
// DOM Elements
// ========================================
const navbar = document.querySelector('.navbar');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const hamburger = document.querySelector('.hamburger');
const typedTextElement = document.querySelector('.typed-text');
const contactForm = document.querySelector('.contact-form');

// ========================================
// Mobile Navigation
// ========================================
function initMobileNav() {
    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// ========================================
// Smooth Scrolling
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Typing Animation
// ========================================
function initTypingAnimation() {
    if (!typedTextElement) return;

    const texts = [
        'Frontend Developer',
        'UI/UX Designer',
        'React Specialist',
        'Creative Coder'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let pauseTimeout = null;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 30 : 80;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        pauseTimeout = setTimeout(type, typeSpeed);
    }

    // Start after initial animation
    setTimeout(type, 1200);
}

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbarScroll() {
    if (!navbar) return;

    let lastScrollY = 0;
    let ticking = false;

    function updateNavbar() {
        const currentScrollY = window.pageYOffset;
        
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });
}

// ========================================
// Scroll Reveal Animation
// ========================================
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to reveal
    const revealElements = document.querySelectorAll(
        '.project-card, .skill-category, .about-header, .about-left, .about-content-card, .about-stats, .contact-content'
    );

    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
        observer.observe(el);
    });

    // Add reveal class style
    const style = document.createElement('style');
    style.textContent = `.revealed { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);
}

// ========================================
// About Section - Stats Counter Animation
// ========================================
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                
                if (!isNaN(target)) {
                    let current = 0;
                    const increment = target / 40;
                    const duration = 2000;
                    const stepTime = duration / 40;

                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(counter);
                        }
                        element.textContent = Math.floor(current);
                    }, stepTime);
                }
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

// ========================================
// About Section - Hover Glow Effect
// ========================================
function initAboutGlowEffect() {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Add glow style
    const style = document.createElement('style');
    style.textContent = `
        .stat-card::before {
            content: '';
            position: absolute;
            top: var(--mouse-y, 50%);
            left: var(--mouse-x, 50%);
            width: 150px;
            height: 150px;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            z-index: 0;
        }
        .stat-card:hover::before {
            opacity: 1;
        }
        .stat-card {
            position: relative;
            overflow: hidden;
        }
        .stat-card > * {
            position: relative;
            z-index: 1;
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// Magnetic Button Effect
// ========================================
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.cta-primary, .cta-secondary');

    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
        });
    });
}

// ========================================
// About Section Button Ripple Effect
// ========================================
function initAboutButtonRipple() {
    const aboutBtns = document.querySelectorAll('.about-btn');

    aboutBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: aboutRipple 0.6s ease-out;
                pointer-events: none;
            `;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple keyframe
    if (!document.querySelector('#about-ripple-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'about-ripple-keyframes';
        keyframes.textContent = `
            @keyframes aboutRipple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// About Section Info Cards Hover Effect
// ========================================
function initInfoCardHover() {
    const infoCards = document.querySelectorAll('.info-item');

    infoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.info-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.info-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// ========================================
// Social Link Tilt Effect
// ========================================
function initSocialTilt() {
    const socialLinks = document.querySelectorAll('.social-link');

    socialLinks.forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            link.style.transform = `
                perspective(1000px)
                rotateY(${x * 15}deg)
                rotateX(${-y * 15}deg)
                translateY(-4px)
                scale(1.05)
            `;
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ========================================
// Tech Icon Hover Effect
// ========================================
function initTechHover() {
    const techIcons = document.querySelectorAll('.tech-icon');

    techIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            techIcons.forEach(otherIcon => {
                if (otherIcon !== icon) {
                    otherIcon.style.opacity = '0.4';
                    otherIcon.style.transform = 'scale(0.9)';
                }
            });
        });

        icon.addEventListener('mouseleave', () => {
            techIcons.forEach(otherIcon => {
                otherIcon.style.opacity = '1';
                otherIcon.style.transform = 'scale(1)';
            });
        });
    });
}

// ========================================
// Parallax Effect on Hero
// ========================================
function initParallax() {
    const hero = document.querySelector('.hero');
    const orbs = document.querySelectorAll('.gradient-orb');
    const imageContainer = document.querySelector('.image-container');

    if (!hero) return;

    let ticking = false;

    function updateParallax() {
        const scrollY = window.pageYOffset;
        const heroRect = hero.getBoundingClientRect();
        
        if (heroRect.bottom > 0) {
            orbs.forEach((orb, index) => {
                const speed = 0.1 + (index * 0.05);
                orb.style.transform = `translateY(${scrollY * speed}px)`;
            });

            if (imageContainer) {
                imageContainer.style.transform = `translateY(${scrollY * 0.05}px)`;
            }
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true });
}

// ========================================
// Cursor Glow Effect
// ========================================
function initCursorGlow() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const glowElement = document.createElement('div');
    glowElement.className = 'cursor-glow';
    glowElement.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
        opacity: 0;
    `;
    document.body.appendChild(glowElement);

    hero.addEventListener('mousemove', (e) => {
        glowElement.style.left = e.clientX + 'px';
        glowElement.style.top = e.clientY + 'px';
        glowElement.style.opacity = '1';
    });

    hero.addEventListener('mouseleave', () => {
        glowElement.style.opacity = '0';
    });
}

// ========================================
// Active Navigation Link
// ========================================
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');

    function updateActiveLink() {
        let currentSection = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSection}`) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });

    // Add active link style
    const style = document.createElement('style');
    style.textContent = `
        .nav-links a.active { color: var(--color-text); }
        .nav-links a.active::after { width: 100%; }
    `;
    document.head.appendChild(style);
}

// ========================================
// Contact Form Handler (EmailJS handled in HTML)
// ========================================
function initContactForm() {
    // Form submission is handled by EmailJS in index.html
}

// ========================================
// Notification System
// ========================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: rgba(9, 9, 11, 0.95);
        backdrop-filter: blur(20px);
        color: #fafafa;
        padding: 16px 24px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
        z-index: 9999;
        animation: slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { opacity: 0; transform: translateX(100px); }
            to { opacity: 1; transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Skills Section - Progress Bar Animation
// ========================================
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.setProperty('--progress-width', `${width}%`);
                
                // Add animated class with delay for stagger effect
                setTimeout(() => {
                    progressBar.classList.add('animated');
                }, 200);
                
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => observer.observe(bar));
}

// ========================================
// Skills Section - Card Hover Glow Effect
// ========================================
function initSkillCardGlow() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--glow-x', `${x}px`);
            card.style.setProperty('--glow-y', `${y}px`);
        });
    });

    // Add glow effect style
    const style = document.createElement('style');
    style.textContent = `
        .skill-card::after {
            content: '';
            position: absolute;
            top: var(--glow-y, 50%);
            left: var(--glow-x, 50%);
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            z-index: 0;
        }
        .skill-card:hover::after {
            opacity: 1;
        }
        .skill-card > * {
            position: relative;
            z-index: 1;
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// Skills Section - Tech Item Animation
// ========================================
function initTechItemAnimation() {
    const techItems = document.querySelectorAll('.tech-item');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const item = entry.target;
                item.style.animation = `fadeInUp 0.5s ease ${index * 0.05}s forwards`;
                item.style.opacity = '0';
                observer.unobserve(item);
            }
        });
    }, observerOptions);

    techItems.forEach(item => {
        item.style.opacity = '0';
        observer.observe(item);
    });

    // Add keyframe if not exists
    if (!document.querySelector('#tech-item-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'tech-item-keyframes';
        keyframes.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// Skills Section - Category Animation
// ========================================
function initCategoryAnimation() {
    const categories = document.querySelectorAll('.skill-category');
    
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const category = entry.target;
                category.style.animation = `slideInFromBottom 0.6s ease ${index * 0.15}s forwards`;
                category.style.opacity = '0';
                observer.unobserve(category);
            }
        });
    }, observerOptions);

    categories.forEach(category => {
        category.style.opacity = '0';
        observer.observe(category);
    });

    // Add keyframe if not exists
    if (!document.querySelector('#category-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'category-keyframes';
        keyframes.textContent = `
            @keyframes slideInFromBottom {
                from {
                    opacity: 0;
                    transform: translateY(40px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// Projects Section - Card Animation
// ========================================
function initProjectCardAnimation() {
    const projectCards = document.querySelectorAll('.project-card');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const card = entry.target;
                card.style.animation = `projectCardReveal 0.6s ease ${index * 0.1}s forwards`;
                card.style.opacity = '0';
                observer.unobserve(card);
            }
        });
    }, observerOptions);

    projectCards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Add keyframe if not exists
    if (!document.querySelector('#project-card-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'project-card-keyframes';
        keyframes.textContent = `
            @keyframes projectCardReveal {
                from {
                    opacity: 0;
                    transform: translateY(40px) scale(0.95);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// Projects Section - Tech Badge Stagger
// ========================================
function initTechBadgeStagger() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const badges = card.querySelectorAll('.tech-badge');
        badges.forEach((badge, index) => {
            badge.style.animationDelay = `${index * 0.05}s`;
        });
    });
}

// ========================================
// Projects Section - Image Tilt Effect
// ========================================
function initProjectImageTilt() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const image = card.querySelector('.project-image');
        if (!image) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            const tiltX = y * 10;
            const tiltY = -x * 10;
            
            image.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            image.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            image.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            image.style.transition = 'transform 0.1s ease';
        });
    });
}

// ========================================
// Projects Section - Button Ripple Effect
// ========================================
function initProjectButtonRipple() {
    const buttons = document.querySelectorAll('.project-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'button-ripple';
            ripple.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                left: ${x}px;
                top: ${y}px;
                animation: rippleEffect 0.6s ease-out forwards;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple keyframe if not exists
    if (!document.querySelector('#ripple-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'ripple-keyframes';
        keyframes.textContent = `
            @keyframes rippleEffect {
                to {
                    width: 300px;
                    height: 300px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// Contact Section - Particles Animation
// ========================================
function initContactParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 30;
    const colors = [
        'rgba(99, 102, 241, 0.4)',
        'rgba(168, 85, 247, 0.4)',
        'rgba(236, 72, 153, 0.3)',
        'rgba(255, 255, 255, 0.2)'
    ];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 20;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            background: ${color};
            animation-duration: ${duration}s;
            animation-delay: -${delay}s;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// ========================================
// Contact Section - Social Card Hover
// ========================================
function initSocialCardHover() {
    const socialCards = document.querySelectorAll('.social-card');
    
    socialCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--card-x', `${x}px`);
            card.style.setProperty('--card-y', `${y}px`);
        });
    });

    // Add hover glow effect style
    const style = document.createElement('style');
    style.textContent = `
        .social-card::before {
            content: '';
            position: absolute;
            top: var(--card-y, 50%);
            left: var(--card-x, 50%);
            width: 150px;
            height: 150px;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            z-index: 0;
            border-radius: 50%;
        }
        .social-card:hover::before {
            opacity: 1;
        }
        .social-card > * {
            position: relative;
            z-index: 1;
        }
        .social-card {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// Contact Section - Detail Card Animation
// ========================================
function initDetailCardAnimation() {
    const detailCards = document.querySelectorAll('.contact-detail-card');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -20px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const card = entry.target;
                card.style.animation = `detailCardSlide 0.5s ease ${index * 0.1}s forwards`;
                card.style.opacity = '0';
                observer.unobserve(card);
            }
        });
    }, observerOptions);

    detailCards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Add keyframe if not exists
    if (!document.querySelector('#detail-card-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'detail-card-keyframes';
        keyframes.textContent = `
            @keyframes detailCardSlide {
                from {
                    opacity: 0;
                    transform: translateX(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// Contact Section - Form Input Animation
// ========================================
function initFormInputAnimation() {
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    
    formInputs.forEach(input => {
        // Add focus class to parent
        input.addEventListener('focus', () => {
            input.closest('.form-group').classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.closest('.form-group').classList.remove('focused');
        });
        
        // Check if already has value
        if (input.value) {
            input.closest('.form-group').classList.add('has-value');
        }
        
        input.addEventListener('input', () => {
            if (input.value) {
                input.closest('.form-group').classList.add('has-value');
            } else {
                input.closest('.form-group').classList.remove('has-value');
            }
        });
    });

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .form-group.focused .input-border {
            width: calc(100% - 40px) !important;
        }
        .form-group.focused label {
            color: var(--color-accent-light) !important;
        }
        .form-group.focused label svg {
            opacity: 1 !important;
            color: var(--color-accent-light) !important;
        }
        .form-group input:focus,
        .form-group textarea:focus {
            background: rgba(99, 102, 241, 0.05) !important;
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// Contact Section - Submit Button Animation
// ========================================
function initSubmitButtonAnimation() {
    function addRipple(btn) {
        if (!btn) return;
        btn.addEventListener('click', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.4);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                left: ${x}px;
                top: ${y}px;
                animation: submitRipple 0.6s ease-out forwards;
                pointer-events: none;
                z-index: 10;
            `;
            
            btn.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    }

    addRipple(document.querySelector('.submit-btn'));
    addRipple(document.querySelector('.linkedin-btn'));

    // Add ripple keyframe
    if (!document.querySelector('#submit-ripple-keyframes')) {
        const keyframes = document.createElement('style');
        keyframes.id = 'submit-ripple-keyframes';
        keyframes.textContent = `
            @keyframes submitRipple {
                to {
                    width: 400px;
                    height: 400px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(keyframes);
    }
}

// ========================================
// Contact Form Submission (EmailJS handled in HTML)
// ========================================
function initContactFormSubmission() {
    // Form submission is handled by EmailJS in index.html
}

// ========================================
// Back to Top Button
// ========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    // Show/hide button on scroll
    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });

    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initial check
    toggleBackToTop();
}

// ========================================
// Footer Link Smooth Scroll
// ========================================
function initFooterSmoothScroll() {
    const footerLinks = document.querySelectorAll('.footer-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initSmoothScroll();
    initTypingAnimation();
    initNavbarScroll();
    initScrollReveal();
    initStatsCounter();
    initAboutGlowEffect();
    initProgressBars();
    initSkillCardGlow();
    initTechItemAnimation();
    initCategoryAnimation();
    initProjectCardAnimation();
    initTechBadgeStagger();
    initProjectImageTilt();
    initProjectButtonRipple();
    initContactParticles();
    initSocialCardHover();
    initDetailCardAnimation();
    initFormInputAnimation();
    initSubmitButtonAnimation();
    initContactFormSubmission();
    initMagneticButtons();
    initSocialTilt();
    initTechHover();
    initParallax();
    initCursorGlow();
    initActiveNavLinks();
    initBackToTop();
    initFooterSmoothScroll();
    initAboutButtonRipple();
    initInfoCardHover();
});