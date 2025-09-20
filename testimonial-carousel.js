// Testimonial Carousel with GSAP Animations
class TestimonialCarousel {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 0;
        this.isPlaying = true;
        this.autoPlayInterval = null;
        this.progressInterval = null;
        this.autoPlayDuration = 5000; // 5 seconds
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        // Get carousel elements
        this.carousel = document.querySelector('.testimonials-carousel');
        this.slides = document.querySelectorAll('.testimonial-slide');
        this.dots = document.querySelectorAll('.carousel-dots .dot');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.playPauseBtn = document.querySelector('.play-pause-btn');
        this.progressFill = document.querySelector('.progress-fill');
        this.slidesContainer = document.querySelector('.testimonial-slides');
        
        if (!this.carousel || !this.slides.length) return;
        
        this.totalSlides = this.slides.length;
        
        // Initialize GSAP timeline
        this.tl = gsap.timeline({ paused: true });
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Setup initial state
        this.setupInitialState();
        
        // Start autoplay
        this.startAutoPlay();
        
        // Setup scroll trigger animations
        this.setupScrollAnimations();
    }
    
    setupEventListeners() {
        // Navigation buttons
        this.prevBtn?.addEventListener('click', () => this.prevSlide());
        this.nextBtn?.addEventListener('click', () => this.nextSlide());
        
        // Dot navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Play/pause button
        this.playPauseBtn?.addEventListener('click', () => this.toggleAutoPlay());
        
        // Pause on hover
        this.carousel?.addEventListener('mouseenter', () => this.pauseAutoPlay());
        this.carousel?.addEventListener('mouseleave', () => {
            if (this.isPlaying) this.startAutoPlay();
        });
        
        // Touch/swipe support
        this.setupTouchEvents();
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
            if (e.key === ' ') {
                e.preventDefault();
                this.toggleAutoPlay();
            }
        });
    }
    
    setupTouchEvents() {
        let startX = 0;
        let endX = 0;
        let startY = 0;
        let endY = 0;
        let isScrolling = false;
        
        this.carousel?.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isScrolling = false;
        }, { passive: true });
        
        this.carousel?.addEventListener('touchmove', (e) => {
            if (!startX || !startY) return;
            
            const currentX = e.touches[0].clientX;
            const currentY = e.touches[0].clientY;
            
            const diffX = Math.abs(currentX - startX);
            const diffY = Math.abs(currentY - startY);
            
            // Determine if user is scrolling vertically or swiping horizontally
            if (diffY > diffX) {
                isScrolling = true;
                return;
            }
            
            // Only prevent default for horizontal swipes
            if (diffX > 10 && !isScrolling) {
                e.preventDefault();
            }
        }, { passive: false });
        
        this.carousel?.addEventListener('touchend', (e) => {
            if (isScrolling) return;
            
            endX = e.changedTouches[0].clientX;
            endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = Math.abs(startY - endY);
            
            // Only trigger slide change for horizontal swipes
            if (Math.abs(diffX) > 50 && diffY < 100) {
                if (diffX > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
            
            // Reset values
            startX = 0;
            startY = 0;
            endX = 0;
            endY = 0;
            isScrolling = false;
        }, { passive: true });
    }
    
    setupInitialState() {
        // Hide all slides except first
        this.slides.forEach((slide, index) => {
            if (index === 0) {
                slide.classList.add('active');
                gsap.set(slide, { opacity: 1, scale: 1 });
            } else {
                slide.classList.remove('active');
                gsap.set(slide, { opacity: 0, scale: 0.95 });
            }
        });
        
        // Set first dot as active
        this.updateDots();
        
        // Position slides container
        gsap.set(this.slidesContainer, { x: 0 });
    }
    
    setupScrollAnimations() {
        // Animate carousel entrance
        gsap.from(this.carousel, {
            duration: 1,
            y: 100,
            opacity: 0,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: this.carousel,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
        
        // Animate individual elements
        gsap.from('.carousel-nav .nav-btn', {
            duration: 0.8,
            scale: 0,
            stagger: 0.2,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: this.carousel,
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            }
        });
        
        gsap.from('.carousel-dots .dot', {
            duration: 0.6,
            scale: 0,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: '.carousel-dots',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    }
    
    goToSlide(index) {
        if (index === this.currentSlide) return;
        
        const direction = index > this.currentSlide ? 1 : -1;
        const prevSlide = this.currentSlide;
        this.currentSlide = index;
        
        // Animate slide transition
        this.animateSlideTransition(prevSlide, this.currentSlide, direction);
        
        // Update dots
        this.updateDots();
        
        // Reset autoplay
        if (this.isPlaying) {
            this.resetAutoPlay();
        }
    }
    
    animateSlideTransition(fromIndex, toIndex, direction) {
        const fromSlide = this.slides[fromIndex];
        const toSlide = this.slides[toIndex];
        
        // Create timeline for smooth transition
        const tl = gsap.timeline();
        
        // Animate out current slide
        tl.to(fromSlide, {
            duration: 0.6,
            opacity: 0,
            scale: 0.95,
            x: direction * -50,
            ease: 'power2.inOut',
            onComplete: () => {
                fromSlide.classList.remove('active');
                gsap.set(fromSlide, { x: 0 });
            }
        });
        
        // Animate in new slide
        tl.fromTo(toSlide, 
            { 
                opacity: 0, 
                scale: 0.95, 
                x: direction * 50 
            },
            {
                duration: 0.8,
                opacity: 1,
                scale: 1,
                x: 0,
                ease: 'power2.out',
                onStart: () => {
                    toSlide.classList.add('active');
                }
            }, 
            '-=0.3'
        );
        
        // Animate quote icon
        const quoteIcon = toSlide.querySelector('.quote-icon');
        if (quoteIcon) {
            tl.from(quoteIcon, {
                duration: 0.8,
                rotation: 180,
                scale: 0,
                ease: 'back.out(1.7)'
            }, '-=0.6');
        }
        
        // Animate content
        const content = toSlide.querySelector('.testimonial-content p');
        if (content) {
            tl.from(content, {
                duration: 0.8,
                y: 30,
                opacity: 0,
                ease: 'power2.out'
            }, '-=0.6');
        }
        
        // Animate author info
        const author = toSlide.querySelector('.testimonial-author');
        if (author) {
            tl.from(author.children, {
                duration: 0.6,
                y: 20,
                opacity: 0,
                stagger: 0.1,
                ease: 'power2.out'
            }, '-=0.4');
        }
        
        // Animate rating stars
        const stars = toSlide.querySelectorAll('.rating i');
        if (stars.length) {
            tl.from(stars, {
                duration: 0.4,
                scale: 0,
                rotation: 180,
                stagger: 0.1,
                ease: 'back.out(1.7)'
            }, '-=0.3');
        }
    }
    
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.goToSlide(prevIndex);
    }
    
    updateDots() {
        this.dots.forEach((dot, index) => {
            if (index === this.currentSlide) {
                dot.classList.add('active');
                gsap.to(dot, { duration: 0.3, scale: 1.2, ease: 'back.out(1.7)' });
            } else {
                dot.classList.remove('active');
                gsap.to(dot, { duration: 0.3, scale: 1, ease: 'power2.out' });
            }
        });
    }
    
    startAutoPlay() {
        if (!this.isPlaying) return;
        
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDuration);
        
        this.startProgressAnimation();
    }
    
    pauseAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
        
        gsap.set(this.progressFill, { width: '0%' });
    }
    
    resetAutoPlay() {
        this.pauseAutoPlay();
        if (this.isPlaying) {
            this.startAutoPlay();
        }
    }
    
    toggleAutoPlay() {
        this.isPlaying = !this.isPlaying;
        
        const icon = this.playPauseBtn?.querySelector('i');
        if (icon) {
            if (this.isPlaying) {
                icon.className = 'fas fa-pause';
                this.startAutoPlay();
                
                // Animate button
                gsap.to(this.playPauseBtn, {
                    duration: 0.3,
                    backgroundColor: '#10b981',
                    scale: 1.1,
                    ease: 'back.out(1.7)',
                    yoyo: true,
                    repeat: 1
                });
            } else {
                icon.className = 'fas fa-play';
                this.pauseAutoPlay();
                
                // Animate button
                gsap.to(this.playPauseBtn, {
                    duration: 0.3,
                    backgroundColor: '#ef4444',
                    scale: 1.1,
                    ease: 'back.out(1.7)',
                    yoyo: true,
                    repeat: 1
                });
            }
        }
    }
    
    startProgressAnimation() {
        if (!this.progressFill) return;
        
        gsap.set(this.progressFill, { width: '0%' });
        
        gsap.to(this.progressFill, {
            duration: this.autoPlayDuration / 1000,
            width: '100%',
            ease: 'none'
        });
    }
    
    // Public method to destroy the carousel
    destroy() {
        this.pauseAutoPlay();
        
        // Remove event listeners
        this.prevBtn?.removeEventListener('click', this.prevSlide);
        this.nextBtn?.removeEventListener('click', this.nextSlide);
        this.playPauseBtn?.removeEventListener('click', this.toggleAutoPlay);
        
        this.dots.forEach((dot, index) => {
            dot.removeEventListener('click', () => this.goToSlide(index));
        });
    }
}

// Initialize carousel when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.testimonialCarousel = new TestimonialCarousel();
});

// Add carousel-specific styles
const carouselStyles = document.createElement('style');
carouselStyles.textContent = `
    /* Additional carousel animations */
    .testimonial-slide {
        will-change: transform, opacity;
    }
    
    .carousel-container {
        will-change: transform;
    }
    
    /* Smooth scroll behavior */
    .testimonials-carousel {
        scroll-behavior: smooth;
    }
    
    /* Focus styles for accessibility */
    .nav-btn:focus,
    .dot:focus,
    .play-pause-btn:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
    
    /* Loading state */
    .testimonials-carousel.loading {
        opacity: 0.7;
        pointer-events: none;
    }
    
    /* Animation performance optimizations */
    .testimonial-slide * {
        backface-visibility: hidden;
        -webkit-font-smoothing: antialiased;
    }
`;

document.head.appendChild(carouselStyles);

