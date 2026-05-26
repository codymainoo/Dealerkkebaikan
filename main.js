// Shared JavaScript Logic for Iron & Anvil Custom Co.

// --- 1. Loading Screen Logic ---
window.addEventListener('load', () => {
    const loaderBar = document.getElementById('loader-bar');
    if (!loaderBar) {
        // If there's no loader on the page (or already removed), initialize animations immediately
        initGlobalAnimations();
        if (typeof initPageAnimations === 'function') {
            initPageAnimations();
        }
        return;
    }

    let progress = 0;
    // Fake loading progress for cinematic effect
    const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress > 100) progress = 100;
        loaderBar.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                gsap.to('#loader', {
                    yPercent: -100,
                    duration: 1,
                    ease: 'power4.inOut',
                    onComplete: () => {
                        document.getElementById('loader').style.display = 'none';
                        initGlobalAnimations(); // Start global animations after load
                        // Call page-specific animations if defined
                        if (typeof initPageAnimations === 'function') {
                            initPageAnimations();
                        }
                    }
                });
            }, 500);
        }
    }, 100);
});

// --- 2. Smooth Scroll Setup (Lenis) ---
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// --- 3. Navigation Controls ---
const nav = document.querySelector('nav');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Sticky Nav Effect on scroll
if (nav) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// Mobile Menu Toggle
if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });
    closeMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
    });

    // Close menu when a link inside is clicked (smooth transition)
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    });
}

// --- 4. Global GSAP Animations ---
gsap.registerPlugin(ScrollTrigger);

function initGlobalAnimations() {
    // Common Reveal Animation for elements as they scroll into view
    const revealElements = document.querySelectorAll('.gs-reveal');
    revealElements.forEach((elem) => {
        gsap.fromTo(elem, 
            { autoAlpha: 0, y: 50 }, 
            { 
                duration: 1, 
                autoAlpha: 1, 
                y: 0, 
                ease: "power3.out",
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%", // Trigger when top of element hits 85% of viewport
                    toggleActions: "play none none none"
                }
            }
        );
    });

    // Animate elements on the page that reveal upwards on initial load (like Hero typography)
    const revealUpElements = document.querySelectorAll('.gs-reveal-up');
    revealUpElements.forEach((elem, index) => {
        const delay = elem.getAttribute('style') || '';
        const delayMatch = delay.match(/animation-delay:\s*([0-9.]+)s/);
        const parsedDelay = delayMatch ? parseFloat(delayMatch[1]) : 0;
        
        gsap.fromTo(elem,
            { autoAlpha: 0, y: 30 },
            {
                duration: 1,
                autoAlpha: 1,
                y: 0,
                delay: parsedDelay,
                ease: "power3.out"
            }
        );
    });
}
