// Advanced Professional Animations with GSAP
document.addEventListener('DOMContentLoaded', function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, TextPlugin);
    
    // Initialize all advanced animations
    initAdvancedLoader();
    initHeroAnimations();
    initMorphingBackground();
    initCursorTrail();
    initScrollTriggeredAnimations();
    initAdvancedNavigation();
    initMagneticButtons();
    initAdvancedParallax();
    initTextRevealAnimations();
    initCardHoverEffects();
    initTechOrbitAnimations();
});

// Advanced Loading Screen with GSAP
function initAdvancedLoader() {
    const loader = document.createElement('div');
    loader.className = 'advanced-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <span class="logo-letter">R</span>
                <span class="logo-letter">B</span>
            </div>
            <div class="loader-progress">
                <div class="progress-bar"></div>
            </div>
            <div class="loader-text">Loading Amazing Experience...</div>
        </div>
        <div class="loader-particles"></div>
    `;
    document.body.appendChild(loader);
    
    // Create particle system for loader
    createLoaderParticles();
    
    // GSAP Timeline for loader
    const loaderTl = gsap.timeline();
    
    loaderTl
        .from('.logo-letter', {
            duration: 0.8,
            y: 100,
            opacity: 0,
            rotation: 180,
            stagger: 0.2,
            ease: 'back.out(1.7)'
        })
        .to('.progress-bar', {
            duration: 2,
            width: '100%',
            ease: 'power2.inOut'
        }, '-=0.5')
        .from('.loader-text', {
            duration: 0.6,
            y: 30,
            opacity: 0,
            ease: 'power2.out'
        }, '-=1.5')
        .to('.advanced-loader', {
            duration: 1,
            opacity: 0,
            scale: 1.1,
            ease: 'power2.inOut',
            onComplete: () => {
                document.body.removeChild(loader);
                initMainAnimations();
            }
        }, '+=0.5');
}

// Create particle system for loader
function createLoaderParticles() {
    const particlesContainer = document.querySelector('.loader-particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'loader-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        particlesContainer.appendChild(particle);
        
        gsap.to(particle, {
            duration: Math.random() * 3 + 2,
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            opacity: Math.random(),
            scale: Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }
}

// Main animations after loading
function initMainAnimations() {
    // Hero entrance animation
    const heroTl = gsap.timeline();
    
    heroTl
        .from('.navbar', {
            duration: 1,
            y: -100,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.availability-badge', {
            duration: 0.8,
            scale: 0,
            opacity: 0,
            ease: 'back.out(1.7)'
        }, '-=0.5')
        .from('.hero-title', {
            duration: 1.2,
            y: 100,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.3')
        .from('.hero-description', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power2.out'
        }, '-=0.8')
        .from('.hero-actions .btn', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            stagger: 0.2,
            ease: 'power2.out'
        }, '-=0.5')
        .from('.floating-card', {
            duration: 1.5,
            scale: 0,
            opacity: 0,
            rotation: 180,
            stagger: 0.3,
            ease: 'back.out(1.7)'
        }, '-=1');
}

// Advanced Hero Animations
function initHeroAnimations() {
    // Typing animation for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        gsap.to(heroTitle, {
            duration: 2,
            text: text,
            ease: 'none',
            delay: 2
        });
    }
    
    // Parallax effect for hero elements
    gsap.to('.floating-card', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
}

// Morphing Background Animation
function initMorphingBackground() {
    const morphingPath = document.querySelector('.morphing-path');
    if (!morphingPath) return;
    
    const paths = [
        'M200,50 Q350,100 350,200 Q350,300 200,350 Q50,300 50,200 Q50,100 200,50',
        'M200,30 Q380,80 380,200 Q380,320 200,370 Q20,320 20,200 Q20,80 200,30',
        'M200,70 Q330,120 330,200 Q330,280 200,330 Q70,280 70,200 Q70,120 200,70',
        'M200,40 Q360,90 360,200 Q360,310 200,360 Q40,310 40,200 Q40,90 200,40'
    ];
    
    let currentPath = 0;
    
    function animateMorph() {
        gsap.to(morphingPath, {
            duration: 4,
            attr: { d: paths[currentPath] },
            ease: 'power2.inOut',
            onComplete: () => {
                currentPath = (currentPath + 1) % paths.length;
                animateMorph();
            }
        });
    }
    
    animateMorph();
}

// Interactive Cursor Trail
function initCursorTrail() {
    const canvas = document.getElementById('cursor-trail');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    const trail = [];
    const maxTrailLength = 20;
    
    let mouse = { x: 0, y: 0 };
    
    document.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        
        trail.push({ x: mouse.x, y: mouse.y });
        if (trail.length > maxTrailLength) {
            trail.shift();
        }
    });
    
    function animateTrail() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        trail.forEach((point, index) => {
            const alpha = index / maxTrailLength;
            const size = alpha * 10;
            
            ctx.beginPath();
            ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(102, 126, 234, ${alpha * 0.5})`;
            ctx.fill();
        });
        
        requestAnimationFrame(animateTrail);
    }
    
    animateTrail();
}

// Advanced Scroll Triggered Animations
function initScrollTriggeredAnimations() {
    // Staggered card animations
    gsap.from('.feature-card', {
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        }
    });
    
    // Project cards with 3D effect
    gsap.from('.project-card', {
        duration: 1.2,
        rotationX: 90,
        y: 100,
        opacity: 0,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });
    
    // Service cards with magnetic effect
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                scale: 1.05,
                rotationY: 5,
                rotationX: 5,
                z: 50,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                scale: 1,
                rotationY: 0,
                rotationX: 0,
                z: 0,
                ease: 'power2.out'
            });
        });
    });
    
    // Stats counter animation
    document.querySelectorAll('.stat-number').forEach(stat => {
        const finalValue = stat.textContent;
        const isPercentage = finalValue.includes('%');
        const isPlus = finalValue.includes('+');
        const numValue = parseInt(finalValue);
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: () => {
                gsap.from({ value: 0 }, {
                    duration: 2,
                    value: numValue,
                    ease: 'power2.out',
                    onUpdate: function() {
                        const current = Math.round(this.targets()[0].value);
                        stat.textContent = current + (isPercentage ? '%' : '') + (isPlus ? '+' : '');
                    }
                });
            }
        });
    });
}

// Advanced Navigation with GSAP
function initAdvancedNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
            const scrollTop = self.scroll();
            
            if (scrollTop > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Hide/show navbar based on scroll direction
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                gsap.to(navbar, { duration: 0.3, y: -100, ease: 'power2.out' });
            } else {
                gsap.to(navbar, { duration: 0.3, y: 0, ease: 'power2.out' });
            }
            
            lastScrollTop = scrollTop;
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: { y: target, offsetY: 70 },
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

// Magnetic Buttons Effect
function initMagneticButtons() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                duration: 0.3,
                scale: 1,
                x: 0,
                y: 0,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                duration: 0.3,
                x: x * 0.3,
                y: y * 0.3,
                ease: 'power2.out'
            });
        });
    });
}

// Advanced Parallax Effects
function initAdvancedParallax() {
    // Background parallax
    gsap.to('.hero::before', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Section backgrounds
    document.querySelectorAll('section').forEach(section => {
        const bg = section.querySelector('::before');
        if (bg) {
            gsap.to(bg, {
                yPercent: -30,
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    });
}

// Text Reveal Animations
function initTextRevealAnimations() {
    document.querySelectorAll('.section-title').forEach(title => {
        const words = title.textContent.split(' ');
        title.innerHTML = words.map(word => `<span class="word">${word}</span>`).join(' ');
        
        gsap.from(title.querySelectorAll('.word'), {
            duration: 0.8,
            y: 100,
            opacity: 0,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });
}

// Advanced Card Hover Effects
function initCardHoverEffects() {
    document.querySelectorAll('.project-card, .service-card').forEach(card => {
        const tl = gsap.timeline({ paused: true });
        
        tl.to(card, {
            duration: 0.3,
            y: -20,
            rotationX: 10,
            rotationY: 5,
            scale: 1.02,
            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
            ease: 'power2.out'
        });
        
        card.addEventListener('mouseenter', () => tl.play());
        card.addEventListener('mouseleave', () => tl.reverse());
        
        // Add tilt effect based on mouse position
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / centerY * -10;
            const rotateY = (x - centerX) / centerX * 10;
            
            gsap.to(card, {
                duration: 0.3,
                rotationX: rotateX,
                rotationY: rotateY,
                ease: 'power2.out'
            });
        });
    });
}

// Tech Orbit Animations
function initTechOrbitAnimations() {
    const techIcons = document.querySelectorAll('.tech-icon');
    
    techIcons.forEach((icon, index) => {
        // Floating animation
        gsap.to(icon, {
            duration: 2 + index * 0.5,
            y: -10,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.2
        });
        
        // Hover effect
        icon.addEventListener('mouseenter', () => {
            gsap.to(icon, {
                duration: 0.3,
                scale: 1.3,
                rotation: 360,
                ease: 'back.out(1.7)'
            });
        });
        
        icon.addEventListener('mouseleave', () => {
            gsap.to(icon, {
                duration: 0.3,
                scale: 1,
                rotation: 0,
                ease: 'power2.out'
            });
        });
    });
    
    // Orbit rotation
    gsap.to('.ring-1', {
        duration: 20,
        rotation: 360,
        repeat: -1,
        ease: 'none'
    });
    
    gsap.to('.ring-2', {
        duration: 25,
        rotation: -360,
        repeat: -1,
        ease: 'none'
    });
}

// Add advanced loader CSS
const loaderStyles = document.createElement('style');
loaderStyles.textContent = `
    .advanced-loader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        overflow: hidden;
    }
    
    .loader-content {
        text-align: center;
        color: white;
        z-index: 2;
        position: relative;
    }
    
    .loader-logo {
        font-size: 4rem;
        font-weight: 900;
        margin-bottom: 2rem;
        display: flex;
        gap: 1rem;
        justify-content: center;
    }
    
    .logo-letter {
        display: inline-block;
        background: linear-gradient(45deg, #f093fb, #f5576c);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .loader-progress {
        width: 200px;
        height: 4px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 2px;
        margin: 0 auto 2rem;
        overflow: hidden;
    }
    
    .progress-bar {
        height: 100%;
        background: linear-gradient(90deg, #f093fb, #f5576c);
        width: 0%;
        border-radius: 2px;
    }
    
    .loader-text {
        font-size: 1.2rem;
        opacity: 0.8;
        font-weight: 500;
    }
    
    .loader-particles {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }
    
    .word {
        display: inline-block;
        overflow: hidden;
    }
`;

document.head.appendChild(loaderStyles);

