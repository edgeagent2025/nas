// ==========================================
// eufy NAS V2 - Interactive Enhancements
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimations();
    initParallaxEffect();
    initScrollAnimations();
    initMockupInteractions();
    initSmoothScroll();
});

// ==========================================
// Hero and Intro Sections Animation - Apple Style
// ==========================================
function initHeroAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -20% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apple-style: smooth, delayed entrance
                const delay = entry.target.classList.contains('hero-v2') ? 100 : 150;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
            }
        });
    }, observerOptions);

    // Observe hero and intro sections
    const heroSection = document.querySelector('.hero-v2');
    const introSections = document.querySelectorAll('.intro-section');

    if (heroSection) {
        // Show hero immediately on page load
        setTimeout(() => {
            heroSection.classList.add('visible');
        }, 100);
        observer.observe(heroSection);
    }

    introSections.forEach((section, index) => {
        observer.observe(section);
    });
}

// ==========================================
// Add Smooth Parallax Effect (Apple-style)
// ==========================================
function initParallaxEffect() {
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const sections = document.querySelectorAll('.intro-section');

        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const speed = 0.1; // Subtle parallax speed

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const yPos = (rect.top - window.innerHeight / 2) * speed;
                if (section.classList.contains('visible')) {
                    section.style.transform = `translateY(${yPos}px) scale(1)`;
                }
            }
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// ==========================================
// Scroll Animations with Intersection Observer
// ==========================================
function initScrollAnimations() {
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

    // Observe all feature sections
    document.querySelectorAll('.ai-feature-section, .privacy-section').forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
        observer.observe(section);
    });

    // Animate feature grid items separately
    document.querySelectorAll('.feature-content, .feature-visual').forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        observer.observe(element);
    });
}

// ==========================================
// Mockup Interactions
// ==========================================
function initMockupInteractions() {
    // Search bar interaction
    const searchBar = document.querySelector('.search-bar input');
    if (searchBar) {
        searchBar.addEventListener('click', function() {
            this.parentElement.style.borderColor = 'rgba(59, 130, 246, 0.5)';
        });

        searchBar.addEventListener('blur', function() {
            this.parentElement.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        });
    }

    // Search result items animation
    const searchResults = document.querySelectorAll('.search-result-item');
    searchResults.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-10px)';

        setTimeout(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 500 + (index * 100));
    });

    // Folder items animation
    const folderItems = document.querySelectorAll('.folder-item');
    folderItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 300 + (index * 100));
    });

    // Album cards hover effect
    const albumCards = document.querySelectorAll('.album-card');
    albumCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });

    // Album cards animation
    albumCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';

        setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 400 + (index * 100));
    });

    // Play button interaction
    const playButton = document.querySelector('.play-button');
    if (playButton) {
        playButton.addEventListener('click', function() {
            const isPlaying = this.textContent === '⏸';
            this.textContent = isPlaying ? '▶' : '⏸';

            // Add pulse animation
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    }

    // Recommendation items interaction
    const recItems = document.querySelectorAll('.rec-item');
    recItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active state from all items
            recItems.forEach(i => {
                i.style.background = 'rgba(255, 255, 255, 0.05)';
                i.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            });

            // Add active state to clicked item
            this.style.background = 'rgba(255, 255, 255, 0.1)';
            this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
    });

    // Privacy features hover effect
    const privacyFeatures = document.querySelectorAll('.privacy-feature');
    privacyFeatures.forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(20px)';

        setTimeout(() => {
            feature.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            feature.style.opacity = '1';
            feature.style.transform = 'translateY(0)';
        }, 200 + (index * 100));

        feature.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.privacy-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        feature.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.privacy-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// ==========================================
// Smooth Scroll
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// Console Message
// ==========================================
console.log('%c eufy NAS V2 ', 'background: #8b5cf6; color: white; font-size: 16px; padding: 4px 8px; border-radius: 4px;');
console.log('Built with love for intelligent data management ✨');
