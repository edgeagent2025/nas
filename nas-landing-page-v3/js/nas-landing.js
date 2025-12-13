// ==========================================
// Zettlab-Style NAS Landing Page Scripts
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initScrollAnimations();
    initHeroHighlights();
    initFeatureDemos();
    initNavbarScroll();
});

// ==========================================
// 平滑滚动
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navbarHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// 滚动动画 - Intersection Observer
// ==========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // 添加渐进式淡入效果
                if (entry.target.classList.contains('section')) {
                    const children = entry.target.querySelectorAll('.feature-full-content, .feature-full-visual');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);

    // 观察所有section
    document.querySelectorAll('.section').forEach((section) => {
        // 为内容元素添加初始样式
        const children = section.querySelectorAll('.feature-full-content, .feature-full-visual');
        children.forEach((child) => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(30px)';
            child.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        });

        observer.observe(section);
    });

    // 观察Hero元素
    const heroElements = document.querySelectorAll('.hero-content-center, .hero-highlights, .hero-stats');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 300);
    });
}

// ==========================================
// Hero 亮点交互
// ==========================================
function initHeroHighlights() {
    const highlights = document.querySelectorAll('.hero-highlight-item');

    highlights.forEach(highlight => {
        highlight.addEventListener('mouseenter', function() {
            const text = this.getAttribute('data-highlight');
            this.style.transform = 'translateY(-8px) scale(1.05)';
        });

        highlight.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==========================================
// Feature Demo 交互效果
// ==========================================
function initFeatureDemos() {
    // 搜索演示动画
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('mouseenter', function() {
            this.style.borderLeftColor = 'var(--color-purple)';
            this.style.borderLeftWidth = '5px';
        });

        searchInput.addEventListener('mouseleave', function() {
            this.style.borderLeftWidth = '3px';
        });
    }

    // 时间线项悬停效果
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--color-purple)';
            this.style.color = 'white';
            this.style.borderLeftColor = 'white';
        });

        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'var(--color-light-gray)';
            this.style.color = 'var(--color-black)';
            this.style.borderLeftColor = 'var(--color-purple)';
        });
    });

    // 播放按钮交互
    const playIcon = document.querySelector('.play-icon');
    if (playIcon) {
        playIcon.addEventListener('click', function() {
            this.textContent = this.textContent === '▶' ? '⏸' : '▶';
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });

        playIcon.style.cursor = 'pointer';
        playIcon.style.transition = 'transform 0.2s ease';
    }

    // 相册分类点击效果
    const albumCategories = document.querySelectorAll('.album-category');
    albumCategories.forEach(category => {
        category.addEventListener('click', function() {
            albumCategories.forEach(c => {
                c.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                c.style.transform = 'scale(1)';
            });

            this.style.borderColor = 'var(--color-purple)';
            this.style.transform = 'scale(1.05)';
        });
    });

    // 安全徽章悬停效果
    const securityBadges = document.querySelectorAll('.security-badge');
    securityBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            this.style.transform = 'scale(1.05)';
        });

        badge.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            this.style.transform = 'scale(1)';
        });

        badge.style.transition = 'all 0.3s ease';
    });

    // 设备项悬停序列动画
    const deviceItems = document.querySelectorAll('.device-item');
    deviceItems.forEach((item, index) => {
        item.addEventListener('mouseenter', function() {
            deviceItems.forEach((d, i) => {
                if (i !== index) {
                    d.style.opacity = '0.5';
                }
            });
        });

        item.addEventListener('mouseleave', function() {
            deviceItems.forEach((d) => {
                d.style.opacity = '1';
            });
        });
    });

    // 结果项滑入动画
    const resultItems = document.querySelectorAll('.result-item');
    resultItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';

        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100 + 500);
    });

    // 流程步骤依次显示
    const flowSteps = document.querySelectorAll('.flow-step, .flow-arrow, .flow-note');
    flowSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'scale(0.8)';

        setTimeout(() => {
            step.style.transition = 'all 0.5s ease';
            step.style.opacity = '1';
            step.style.transform = 'scale(1)';
        }, index * 150 + 300);
    });
}

// ==========================================
// 导航栏滚动效果
// ==========================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ==========================================
// 技术统计数字动画（可选）
// ==========================================
function animateStatNumbers() {
    const statNumbers = document.querySelectorAll('.tech-summary-icon');

    statNumbers.forEach((icon, index) => {
        icon.style.opacity = '0';
        icon.style.transform = 'scale(0)';

        setTimeout(() => {
            icon.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            icon.style.opacity = '1';
            icon.style.transform = 'scale(1)';
        }, index * 150);
    });
}

// 页面加载完成后执行
window.addEventListener('load', () => {
    // 可以在这里添加更多的初始化动画
    console.log('eufy AI NAS Landing Page Loaded');
});
