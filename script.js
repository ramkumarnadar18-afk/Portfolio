// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Optimization
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Initial setup to replace CSS translate
gsap.set(".cursor-dot", { xPercent: -50, yPercent: -50 });
gsap.set(".cursor-outline", { xPercent: -50, yPercent: -50 });

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Fast update for dot
    gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: "power2.out"
    });
    
    // Slower update for outline (lag effect)
    gsap.to(cursorOutline, {
        x: mouseX,
        y: mouseY,
        duration: 0.4,
        ease: "power2.out"
    });
});

// Interactive elements hover effect for cursor
const interactiveElements = document.querySelectorAll('a, button, input, textarea');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursorOutline, { width: 60, height: 60, backgroundColor: 'rgba(0, 240, 255, 0.1)', duration: 0.3 });
    });
    
    el.addEventListener('mouseleave', () => {
        gsap.to(cursorOutline, { width: 40, height: 40, backgroundColor: 'transparent', duration: 0.3 });
    });
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const mobileOverlay = document.querySelector('.mobile-nav-overlay');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

mobileBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    mobileOverlay.classList.toggle('active');
    
    // Animate hamburger to X
    const spans = mobileBtn.querySelectorAll('span');
    if (isMenuOpen) {
        spans[0].style.transform = 'translateY(8px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
        
        // Stagger links in
        gsap.fromTo(mobileLinks, 
            { y: 50, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' }
        );
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        isMenuOpen = false;
        mobileOverlay.classList.remove('active');
        const spans = mobileBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Scroll Progress Indicator
const progressBar = document.querySelector('.scroll-progress');
window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (totalScroll / scrollHeight) * 100;
    progressBar.style.width = `${progress}%`;
}, { passive: true });

// Sticky Nav Background
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

// Initial Load Animations
window.addEventListener('load', () => {
    // Reset ScrollTriggers on load to ensure everything calculates correctly
    ScrollTrigger.refresh();
    
    const heroTl = gsap.timeline();

    heroTl.from(".logo", { y: -20, opacity: 0, duration: 0.5, ease: 'power3.out' })
          .from(".nav-links a", { y: -20, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, "-=0.3")
          .from(".hero-greeting", { y: 20, opacity: 0, duration: 0.5 }, "-=0.2")
          .from(".hero-name", { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, "-=0.2")
          .from(".text-slider-wrapper", { y: 20, opacity: 0, duration: 0.5 }, "-=0.4")
          .from(".hero-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
          .from(".hero-btns a", { y: 20, opacity: 0, duration: 0.5, stagger: 0.2 }, "-=0.4");

    // Text fade animation in hero (handles multiline better than sliding)
    const sliderTexts = document.querySelectorAll('.slider-text');
    if (sliderTexts.length > 1) {
        gsap.set(sliderTexts[0], { opacity: 1 }); // Show first
        
        let textTl = gsap.timeline({ repeat: -1 });
        textTl.to(sliderTexts[0], { opacity: 0, duration: 0.5, delay: 2.5 })
              .to(sliderTexts[1], { opacity: 1, duration: 0.5 })
              .to(sliderTexts[1], { opacity: 0, duration: 0.5, delay: 2.5 })
              .to(sliderTexts[0], { opacity: 1, duration: 0.5 });
    }
});

// Using a standard reveal configuration ensuring visibility
const revealElements = (selector, startConfig) => {
    gsap.utils.toArray(selector).forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: startConfig, // Trigger a bit earlier to avoid hiding issues
                toggleActions: "play none none none" // Play once, don't reverse
            },
            y: 40,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out"
        });
    });
};

// Apply standard reveal to sections
revealElements('.reveal-section > .container > h2, .about-content', 'top 90%');

// Timeline Animation
gsap.utils.toArray('.timeline-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 95%", // Trigger almost immediately when it enters
            toggleActions: "play none none none"
        },
        x: -40,
        opacity: 0,
        duration: 0.5,
        delay: index * 0.1,
        ease: 'power2.out'
    });
});

// Skills Cards Animation
gsap.utils.toArray('.card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 95%',
            toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
    });
});

// Badges Animation
gsap.from('.badge', {
    scrollTrigger: {
        trigger: '.badges-container',
        start: 'top 95%',
        toggleActions: "play none none none"
    },
    scale: 0.8,
    opacity: 0,
    duration: 0.4,
    stagger: 0.05,
    ease: 'back.out(1.5)'
});

// Projects Animation
gsap.utils.toArray('.project-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 95%",
            toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });
});

// Contact Elements Reveal
gsap.utils.toArray('.contact-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 95%',
            toggleActions: "play none none none"
        },
        x: -30,
        opacity: 0,
        duration: 0.5,
        delay: index * 0.1
    });
});

gsap.from('.contact-form', {
    scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 95%',
        toggleActions: "play none none none"
    },
    y: 30,
    opacity: 0,
    duration: 0.7
});

// Form Submission Prevention
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerHTML;
    
    // Safety check in case it's clicked rapidly
    if(btn.disabled) return;
    
    btn.disabled = true;
    btn.innerHTML = '<span>Sent Successfully</span> <i class="fa-solid fa-check"></i>';
    btn.style.color = '#fff';
    btn.style.borderColor = 'var(--secondary-neon)';
    btn.style.background = 'var(--secondary-neon)';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style = '';
        btn.disabled = false;
        e.target.reset();
        
        // Reset label states by blurring focused elements
        document.activeElement?.blur();
    }, 3000);
});

// Smooth Scrolling for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // offset for fixed header
                behavior: 'smooth'
            });
            
            // Set active nav state visually if desired, though scrollTrigger handles active state typically
            document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
            if(this.classList.contains('nav-link')) {
                this.classList.add('active');
            }
        }
    });
});
