/* Interactivity Script for AI & Mind Profile Landing Page */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Header Scroll Effect
    // ==========================================
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. Mobile Navigation Toggle
    // ==========================================
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNavDrawer = document.querySelector('.mobile-nav-drawer');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileNav() {
        mobileNavToggle.classList.toggle('active');
        mobileNavDrawer.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = mobileNavDrawer.classList.contains('active') ? 'hidden' : '';
    }

    mobileNavToggle.addEventListener('click', toggleMobileNav);

    // Close menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNavDrawer.classList.contains('active')) {
                toggleMobileNav();
            }
        });
    });

    // Close menu when resizing window beyond mobile width
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileNavDrawer.classList.contains('active')) {
            toggleMobileNav();
        }
    });

    // ==========================================
    // 3. Tab Navigation (AI Education vs. Counseling)
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Find corresponding pane and make active
            const targetId = btn.getAttribute('data-tab');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // ==========================================
    // 4. Animated Stats Counter (Intersection Observer)
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            let current = 0;
            const duration = 1500; // ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const timer = setInterval(() => {
                current += Math.ceil(target / 100);
                if (current >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    stat.textContent = current.toLocaleString();
                }
            }, stepTime);
        });
    };

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateCounters();
                    animated = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // ==========================================
    // 5. Scroll Reveal Animation for Sections
    // ==========================================
    const revealSections = document.querySelectorAll('section, .cta-card');
    
    // Set initial opacity and transformation for animated sections
    revealSections.forEach(section => {
        // Skip hero section since it loads instantly
        if (section.classList.contains('hero')) return;
        
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealSections.forEach(section => {
        if (!section.classList.contains('hero')) {
            sectionObserver.observe(section);
        }
    });

    // ==========================================
    // 6. KakaoTalk Link Handling & URL Copy
    // ==========================================
    // KakaoTalk Open Chat link mapping
    const KAKAO_OPEN_CHAT_URL = 'https://open.kakao.com/o/sPlaceholder'; // Place your real KakaoTalk Open Chat URL here

    const kakaoChatLinks = document.querySelectorAll('.kakao-chat-link');
    kakaoChatLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // If placeholder, inform user (helpful during development/review)
            if (KAKAO_OPEN_CHAT_URL.includes('sPlaceholder')) {
                e.preventDefault();
                alert('카카오톡 오픈채팅방 주소가 아직 설정되지 않았습니다. code에서 실제 주소로 변경하여 사용하세요!');
            } else {
                link.href = KAKAO_OPEN_CHAT_URL;
            }
        });
    });

    const copyBtn = document.getElementById('copy-link-btn');
    const toast = document.getElementById('toast');

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            let copyText = KAKAO_OPEN_CHAT_URL;
            if (copyText.includes('sPlaceholder')) {
                copyText = 'https://open.kakao.com/o/your-real-chat-link';
            }

            navigator.clipboard.writeText(copyText)
                .then(() => {
                    // Show Toast
                    toast.classList.add('show');
                    setTimeout(() => {
                        toast.classList.remove('show');
                    }, 3000);
                })
                .catch(err => {
                    console.error('클립보드 복사 실패:', err);
                    alert('주소를 복사하는 중 오류가 발생했습니다. 직접 복사해 주세요: ' + copyText);
                });
        });
    }

    // ==========================================
    // 7. Active Navigation Link on Scroll
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-link');
    const navSections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset

        navSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});
