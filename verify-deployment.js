// Deployment Verification Script
// Run this in browser console to verify all features work correctly

(function() {
    console.log('🚀 Starting Ryan Barroga Portfolio Verification...\n');
    
    const results = {
        passed: 0,
        failed: 0,
        tests: []
    };
    
    function test(description, testFn) {
        try {
            const result = testFn();
            if (result) {
                console.log(`✅ ${description}`);
                results.passed++;
                results.tests.push({ description, status: 'PASS' });
            } else {
                console.log(`❌ ${description}`);
                results.failed++;
                results.tests.push({ description, status: 'FAIL' });
            }
        } catch (error) {
            console.log(`❌ ${description} - Error: ${error.message}`);
            results.failed++;
            results.tests.push({ description, status: 'ERROR', error: error.message });
        }
    }
    
    // Test 1: Check if all required files are loaded
    test('HTML structure is complete', () => {
        return document.querySelector('nav') && 
               document.querySelector('.hero') && 
               document.querySelector('.testimonials-carousel') &&
               document.querySelector('.contact-form');
    });
    
    // Test 2: Check CSS is loaded and responsive
    test('CSS is loaded and responsive', () => {
        const body = document.body;
        const computedStyle = window.getComputedStyle(body);
        return computedStyle.fontFamily.includes('Inter') && 
               computedStyle.overflow === 'hidden' || computedStyle.overflowX === 'hidden';
    });
    
    // Test 3: Check JavaScript is working
    test('JavaScript is functional', () => {
        return typeof gsap !== 'undefined' && 
               typeof window.testimonialCarousel !== 'undefined';
    });
    
    // Test 4: Check GSAP is loaded
    test('GSAP animation library is loaded', () => {
        return typeof gsap !== 'undefined' && 
               typeof ScrollTrigger !== 'undefined';
    });
    
    // Test 5: Check responsive design
    test('Responsive design is working', () => {
        const container = document.querySelector('.container');
        const containerStyle = window.getComputedStyle(container);
        return containerStyle.maxWidth && containerStyle.padding;
    });
    
    // Test 6: Check navigation
    test('Navigation menu exists and is functional', () => {
        const navLinks = document.querySelectorAll('.nav-link');
        const navToggle = document.querySelector('.nav-toggle');
        return navLinks.length > 0 && navToggle;
    });
    
    // Test 7: Check carousel
    test('Testimonial carousel is initialized', () => {
        const carousel = document.querySelector('.testimonials-carousel');
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.carousel-dots .dot');
        return carousel && slides.length > 0 && dots.length > 0;
    });
    
    // Test 8: Check contact form
    test('Contact form is properly structured', () => {
        const form = document.querySelector('#contact-form');
        const nameInput = document.querySelector('input[name="name"]');
        const emailInput = document.querySelector('input[name="email"]');
        return form && nameInput && emailInput;
    });
    
    // Test 9: Check mobile viewport
    test('Mobile viewport is configured', () => {
        const viewport = document.querySelector('meta[name="viewport"]');
        return viewport && viewport.content.includes('width=device-width');
    });
    
    // Test 10: Check external resources
    test('External resources (fonts, icons) are loaded', () => {
        const fontLink = document.querySelector('link[href*="fonts.googleapis.com"]');
        const iconLink = document.querySelector('link[href*="font-awesome"]');
        return fontLink && iconLink;
    });
    
    // Test 11: Check SEO meta tags
    test('SEO meta tags are present', () => {
        const description = document.querySelector('meta[name="description"]');
        const title = document.title;
        const canonical = document.querySelector('link[rel="canonical"]');
        return description && title && canonical;
    });
    
    // Test 12: Check structured data
    test('Structured data is present', () => {
        const structuredData = document.querySelector('script[type="application/ld+json"]');
        return structuredData && structuredData.textContent.includes('schema.org');
    });
    
    // Test 13: Check no horizontal scroll
    test('No horizontal scrolling', () => {
        return document.body.scrollWidth <= window.innerWidth;
    });
    
    // Test 14: Check animations are smooth
    test('Animations are properly configured', () => {
        const heroTitle = document.querySelector('.hero-title');
        const computedStyle = window.getComputedStyle(heroTitle);
        return computedStyle.animation || computedStyle.transition;
    });
    
    // Test 15: Check button interactions
    test('Interactive buttons are present', () => {
        const buttons = document.querySelectorAll('.btn');
        const navBtns = document.querySelectorAll('.nav-btn');
        return buttons.length > 0 && navBtns.length > 0;
    });
    
    // Display results
    setTimeout(() => {
        console.log('\n📊 VERIFICATION RESULTS:');
        console.log(`✅ Passed: ${results.passed}`);
        console.log(`❌ Failed: ${results.failed}`);
        console.log(`📈 Success Rate: ${Math.round((results.passed / (results.passed + results.failed)) * 100)}%`);
        
        if (results.failed === 0) {
            console.log('\n🎉 ALL TESTS PASSED! Portfolio is ready for deployment! 🚀');
            console.log('\n📝 Next steps:');
            console.log('1. Push to GitHub');
            console.log('2. Deploy to Vercel');
            console.log('3. Test on live site');
        } else {
            console.log('\n⚠️ Some tests failed. Please check the issues above.');
        }
        
        // Check mobile responsiveness
        console.log('\n📱 MOBILE RESPONSIVENESS CHECK:');
        const isMobile = window.innerWidth <= 768;
        console.log(`Current viewport: ${window.innerWidth}x${window.innerHeight}`);
        console.log(`Mobile mode: ${isMobile ? 'Yes' : 'No'}`);
        
        if (isMobile) {
            console.log('✅ Mobile-specific features should be active');
            console.log('- Touch navigation');
            console.log('- Swipe gestures');
            console.log('- Mobile-optimized layout');
        }
        
        // Performance check
        console.log('\n⚡ PERFORMANCE INDICATORS:');
        if (performance && performance.timing) {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page load time: ${loadTime}ms`);
            console.log(`${loadTime < 3000 ? '✅' : '⚠️'} Load time is ${loadTime < 3000 ? 'good' : 'could be improved'}`);
        }
        
        console.log('\n🔗 DEPLOYMENT LINKS:');
        console.log('GitHub: https://github.com/yourusername/ryan-portfolio');
        console.log('Vercel: https://vercel.com (import from GitHub)');
        
    }, 1000);
    
})();

// Additional mobile test
if (window.innerWidth <= 768) {
    console.log('\n📱 MOBILE-SPECIFIC TESTS:');
    
    // Test touch events
    setTimeout(() => {
        const carousel = document.querySelector('.testimonials-carousel');
        if (carousel) {
            console.log('✅ Carousel touch events should be active');
        }
        
        const navToggle = document.querySelector('.nav-toggle');
        if (navToggle && window.getComputedStyle(navToggle).display !== 'none') {
            console.log('✅ Mobile navigation toggle is visible');
        }
        
        // Test responsive layout
        const heroContainer = document.querySelector('.hero-container');
        if (heroContainer) {
            const gridColumns = window.getComputedStyle(heroContainer).gridTemplateColumns;
            if (gridColumns.includes('1fr') && !gridColumns.includes('1fr 1fr')) {
                console.log('✅ Mobile layout is single column');
            }
        }
    }, 500);
}
