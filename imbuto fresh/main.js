document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavigation();
    initScrollReveals();
    initCounters();
    initBackToTop();
    initWhatsAppForms();
    initScrollProgress();
});

// Loader Animation
function initLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        // Keep loader for at least 800ms to show the animation, then fade out
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    }
}

// Navigation and Mobile Menu
function initNavigation() {
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    // Sticky header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Highlight active link based on current URL
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            const isOpen = mobileMenu.classList.contains('open');
            mobileMenuBtn.innerHTML = isOpen ?
                '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' :
                '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        });
    }
}

// Scroll Reveal Animations using IntersectionObserver
function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal');

    if (reveals.length === 0) return;

    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
}

// Animated Counters for Statistics
function initCounters() {
    const counters = document.querySelectorAll('.counter-value');
    if (counters.length === 0) return;

    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    function startCounter(counter) {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // ms
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    }
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// WhatsApp Form Interception
function initWhatsAppForms() {
    const waForms = document.querySelectorAll('.wa-form');
    waForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            let message = "Hello ImbutoFresh!%0A%0A";

            for (const [key, value] of formData.entries()) {
                const formattedKey = key.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                message += `*${formattedKey}:* ${value}%0A`;
            }

            const waLink = `https://wa.me/250788000000?text=${message}`;
            window.open(waLink, '_blank');
        });
    });

    // Pre-filled WhatsApp buttons
    const waButtons = document.querySelectorAll('.wa-direct-btn');
    waButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const text = btn.getAttribute('data-wa-text') || "Hello ImbutoFresh!";
            const waLink = `https://wa.me/250788000000?text=${encodeURIComponent(text)}`;
            window.open(waLink, '_blank');
        });
    });
}

// FAQ Accordion Logic (Global utility if used on any page)
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const parent = item.parentNode;
            // Close other items
            parent.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current
            item.classList.toggle('active');
        });
    });
}
window.initFAQ = initFAQ; // Expose globally for pages that inject it later

// Testimonial Carousel (Global utility)
function initCarousel(carouselId) {
    const track = document.querySelector(`#${carouselId} .carousel-track`);
    if (!track) return;

    const slides = Array.from(track.children);
    const nextBtn = document.querySelector(`#${carouselId} .nextBtn`);
    const prevBtn = document.querySelector(`#${carouselId} .prevBtn`);
    const dotsNav = document.querySelector(`#${carouselId} .carousel-nav`);
    if (!dotsNav) return;
    const dots = Array.from(dotsNav.children);

    let currentIndex = 0;

    function updateCarousel(index) {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - 1) updateCarousel(currentIndex + 1);
        else updateCarousel(0);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) updateCarousel(currentIndex - 1);
        else updateCarousel(slides.length - 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => updateCarousel(index));
    });

    // Auto-play
    setInterval(() => {
        if (currentIndex < slides.length - 1) updateCarousel(currentIndex + 1);
        else updateCarousel(0);
    }, 5000);
}
window.initCarousel = initCarousel;

// Scroll Progress Bar
function initScrollProgress() {
    // Inject the progress bar into the body dynamically
    const progressContainer = document.createElement('div');
    progressContainer.className = 'scroll-progress-container';

    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    progressBar.id = 'scrollProgressBar';

    progressContainer.appendChild(progressBar);
    document.body.appendChild(progressContainer);

    // Update progress bar on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;

        // Use requestAnimationFrame for smoother performance
        requestAnimationFrame(() => {
            progressBar.style.width = Math.min(Math.max(progress, 0), 100) + '%';
        });
    }, { passive: true });
}
