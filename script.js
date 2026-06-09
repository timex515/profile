/* ============================================
   ZAID PORTFOLIO — INTERACTIVE SCRIPT
   ============================================ */

// ── Particle Background ──────────────────────
(function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    let animId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.color = ['139,92,246', '6,182,212', '244,63,94', '16,185,129'][Math.floor(Math.random() * 4)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Mouse interaction
            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= dx * force * 0.02;
                    this.y -= dy * force * 0.02;
                }
            }

            // Wrap around
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
            ctx.fill();
        }
    }

    function init() {
        particles = [];
        const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const opacity = (1 - dist / 120) * 0.12;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(139,92,246,${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        animId = requestAnimationFrame(animate);
    }

    resize();
    init();
    animate();

    window.addEventListener('resize', () => {
        resize();
        init();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });
})();


// ── Custom Cursor ────────────────────────────
(function initCursor() {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hover effect on interactive elements
    const interactives = document.querySelectorAll('a, button, .skill-card, .stat-card, .highlight-item, .name-letter');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
})();


// ── Navigation ───────────────────────────────
(function initNav() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const sections = document.querySelectorAll('section[id]');

    // Scroll handler
    window.addEventListener('scroll', () => {
        // Navbar background
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });

    // Mobile toggle
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
})();


// ── Typewriter Effect ────────────────────────
const typewriterPhrases = {
    en: [
        'Software Student',
        'Future Developer',
        'Tech Enthusiast',
        'Problem Solver',
        'Lifelong Learner'
    ],
    ar: [
        'طالب برمجيات',
        'مطور المستقبل',
        'شغوف بالتقنية',
        'محلل مشكلات',
        'متعلم مدى الحياة'
    ]
};

(function initTypewriter() {
    const el = document.getElementById('typewriter');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 80;

    function type() {
        const lang = window.currentLanguage || 'en';
        const phrases = typewriterPhrases[lang] || typewriterPhrases['en'];
        const current = phrases[phraseIndex % phrases.length];

        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            speed = 40;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            speed = 80;
        }

        if (!isDeleting && charIndex === current.length) {
            speed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 500; // Pause before next
        }

        setTimeout(type, speed);
    }

    setTimeout(type, 1000);
})();


// ── Scroll Reveal (Intersection Observer) ────
(function initReveal() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
})();


// ── Counter Animation ────────────────────────
(function initCounters() {
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const start = performance.now();

                function updateCounter(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out quad
                    const eased = 1 - (1 - progress) * (1 - progress);
                    counter.textContent = Math.floor(eased * target);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
})();


// ── Skill Bars & Rings Animation ─────────────
(function initSkills() {
    const skillCards = document.querySelectorAll('.skill-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;

                // Animate bar fill
                const barFill = card.querySelector('.skill-bar-fill');
                if (barFill) {
                    const percent = barFill.getAttribute('data-percent');
                    setTimeout(() => {
                        barFill.style.width = percent + '%';
                    }, 200);
                }

                // Animate ring fill
                const ringFill = card.querySelector('.ring-fill');
                if (ringFill) {
                    const percent = parseInt(ringFill.getAttribute('data-percent'));
                    const circumference = 2 * Math.PI * 52; // r=52
                    const offset = circumference - (percent / 100) * circumference;
                    setTimeout(() => {
                        ringFill.style.strokeDashoffset = offset;
                    }, 200);
                }

                // Animate percent number
                const percentNum = card.querySelector('.percent-num');
                const ringNum = card.querySelector('.ring-num');
                [percentNum, ringNum].forEach(numEl => {
                    if (numEl) {
                        const target = parseInt(numEl.getAttribute('data-target'));
                        const duration = 2000;
                        const start = performance.now();

                        function animate(now) {
                            const elapsed = now - start;
                            const progress = Math.min(elapsed / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            numEl.textContent = Math.floor(eased * target);
                            if (progress < 1) {
                                requestAnimationFrame(animate);
                            } else {
                                numEl.textContent = target;
                            }
                        }
                        requestAnimationFrame(animate);
                    }
                });

                observer.unobserve(card);
            }
        });
    }, { threshold: 0.3 });

    skillCards.forEach(card => observer.observe(card));
})();


// ── Tilt Effect on Cards ─────────────────────
(function initTilt() {
    const cards = document.querySelectorAll('.skill-card, .stat-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
})();


// ── Magnetic Button Effect ───────────────────
(function initMagnetic() {
    const buttons = document.querySelectorAll('.btn, .contact-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
})();


// ── Parallax on Hero Section ─────────────────
(function initParallax() {
    const heroContent = document.querySelector('.hero-content');
    const avatarContainer = document.getElementById('avatarContainer');

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        if (heroContent) {
            heroContent.style.transform = `translate(${x * 8}px, ${y * 5}px)`;
        }
        if (avatarContainer) {
            avatarContainer.style.transform = `translate(${-x * 15}px, ${-y * 10}px)`;
        }
    });
})();


// ── Smooth Scroll for Anchor Links ───────────
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
})();


// ── Scroll Indicator Hide ────────────────────
(function initScrollIndicator() {
    const indicator = document.getElementById('scrollIndicator');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            indicator.style.opacity = '0';
            indicator.style.pointerEvents = 'none';
        } else {
            indicator.style.opacity = '1';
            indicator.style.pointerEvents = 'auto';
        }
    });
})();


// ── Name Letters Kinetic Interaction ─────────
(function initNameLetters() {
    const letters = document.querySelectorAll('.name-letter');

    letters.forEach((letter, i) => {
        letter.addEventListener('mouseenter', () => {
            // Random color on each hover
            const colors = ['#8b5cf6', '#06b6d4', '#f43f5e', '#10b981', '#f59e0b'];
            letter.style.color = colors[Math.floor(Math.random() * colors.length)];
        });

        letter.addEventListener('mouseleave', () => {
            letter.style.color = '';
        });

        // Initial stagger animation
        letter.style.animation = `letterReveal 0.8s ${0.6 + i * 0.1}s var(--ease-out-back) both`;
    });

    // Add keyframe dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes letterReveal {
            from {
                opacity: 0;
                transform: translateY(60px) rotateX(90deg);
            }
            to {
                opacity: 1;
                transform: translateY(0) rotateX(0);
            }
        }
    `;
    document.head.appendChild(style);
})();


// ── Translation System ────────────────────────
const translations = {
    en: {
        "doc-title": "Zaid | Software Student & Developer",
        "nav-logo": "<span class=\"logo-bracket\">&lt;</span>Zaid<span class=\"logo-bracket\">/&gt;</span>",
        "nav-home": "Home",
        "nav-about": "About",
        "nav-skills": "Skills",
        "nav-contact": "Contact",
        "hero-hello": "Hello, I'm",
        "hero-desc": "A passionate software student crafting digital experiences with code, creativity, and curiosity.",
        "hero-cta-discover": "Discover More",
        "hero-cta-skills": "View Skills",
        "hero-scroll": "Scroll Down",
        "about-tag": "01 — About Me",
        "about-title": "Who is <span class=\"gradient-text\">Zaid</span>?",
        "about-lead": "I'm a <strong>software student</strong> with a deep passion for technology and an ever-growing curiosity about how digital systems work.",
        "about-p1": "My journey in tech spans across multiple domains — from understanding the core of <strong>computer systems</strong> and building interactive <strong>web interfaces</strong>, to exploring the intricate world of <strong>networks</strong> and writing elegant <strong>Python</strong> code.",
        "about-p2": "I believe in continuous learning and pushing boundaries. Every project I take on is an opportunity to grow, innovate, and create something meaningful. Whether it's designing a responsive frontend or scripting automation with Python, I approach every challenge with dedication and creativity.",
        "about-h1-title": "Software Student",
        "about-h1-desc": "Pursuing excellence in CS",
        "about-h2-title": "Problem Solver",
        "about-h2-desc": "Analytical & creative thinker",
        "about-h3-title": "Fast Learner",
        "about-h3-desc": "Always expanding skills",
        "about-stat1": "Areas of Expertise",
        "about-stat2": "Average Proficiency",
        "about-stat3": "Passion for Learning",
        "skills-tag": "02 — Skills",
        "skills-title": "My <span class=\"gradient-text\">Expertise</span>",
        "skills-subtitle": "A snapshot of my technical proficiency across key domains",
        "skill-computer-name": "Computer Systems",
        "skill-computer-desc": "Hardware, OS fundamentals, troubleshooting & system administration",
        "skill-frontend-name": "Frontend Web",
        "skill-frontend-desc": "HTML, CSS, JavaScript & responsive design principles",
        "skill-networks-name": "Networks",
        "skill-networks-desc": "Network protocols, configuration, security & infrastructure",
        "skill-python-name": "Python",
        "skill-python-desc": "Scripting, automation, data processing & application development",
        "contact-tag": "03 — Contact",
        "contact-title": "Let's <span class=\"gradient-text\">Connect</span>",
        "contact-subtitle": "Interested in collaborating or just want to say hello?",
        "footer-text": "&copy; 2026 Zaid. Crafted with passion & code."
    },
    ar: {
        "doc-title": "زيد | طالب برمجيات ومطور",
        "nav-logo": "<span class=\"logo-bracket\">&lt;</span>زيد<span class=\"logo-bracket\">/&gt;</span>",
        "nav-home": "الرئيسية",
        "nav-about": "نبذة عني",
        "nav-skills": "المهارات",
        "nav-contact": "التواصل",
        "hero-hello": "مرحباً، أنا",
        "hero-desc": "طالب برمجيات شغوف يبتكر تجارب رقمية بالبرمجة والإبداع والفضول.",
        "hero-cta-discover": "اكتشف المزيد",
        "hero-cta-skills": "عرض المهارات",
        "hero-scroll": "مرر للأسفل",
        "about-tag": "٠١ — نبذة عني",
        "about-title": "من هو <span class=\"gradient-text\">زيد</span>؟",
        "about-lead": "أنا <strong>طالب برمجيات</strong> لدي شغف عميق بالتكنولوجيا وفضول متزايد حول كيفية عمل الأنظمة الرقمية.",
        "about-p1": "تمتد رحلتي في التكنولوجيا عبر مجالات متعددة - من فهم جوهر <strong>أنظمة الكمبيوتر</strong> وبناء <strong>واجهات ويب</strong> تفاعلية، إلى استكشاف عالم <strong>الشبكات</strong> المعقد وكتابة أكواد <strong>بايثون</strong> الأنيقة.",
        "about-p2": "أنا أؤمن بالتعلم المستمر وتجاوز الحدود. كل مشروع أقوم به هو فرصة للنمو والابتكار وابتكار شيء ذي مغزى. سواء كان ذلك تصميم واجهة أمامية متجاوبة أو كتابة نصوص برمجية للأتمتة باستخدام بايثون، فإنني أواجه كل تحدٍ بالتفاني والإبداع.",
        "about-h1-title": "طالب برمجيات",
        "about-h1-desc": "السعي نحو التميز في علوم الحاسب",
        "about-h2-title": "محلل مشكلات",
        "about-h2-desc": "مفكر تحليلي وإبداعي",
        "about-h3-title": "سريع التعلم",
        "about-h3-desc": "دائم توسيع المهارات",
        "about-stat1": "مجالات الخبرة",
        "about-stat2": "متوسط الكفاءة",
        "about-stat3": "شغف التعلم",
        "skills-tag": "٠٢ — المهارات",
        "skills-title": "خبراتي <span class=\"gradient-text\">المهنية</span>",
        "skills-subtitle": "لمحة سريعة عن كفاءتي التقنية في المجالات الرئيسية",
        "skill-computer-name": "أنظمة الكمبيوتر",
        "skill-computer-desc": "الأجهزة، أساسيات نظام التشغيل، استكشاف الأخطاء وإصلاحها وإدارة النظام",
        "skill-frontend-name": "واجهة الويب الأمامية",
        "skill-frontend-desc": "HTML، CSS، JavaScript ومبادئ التصميم المتجاوب",
        "skill-networks-name": "الشبكات",
        "skill-networks-desc": "بروتوكولات الشبكة، التكوين، الأمن والبنية التحتية",
        "skill-python-name": "بايثون",
        "skill-python-desc": "كتابة النصوص البرمجية، الأتمتة، معالجة البيانات وتطوير التطبيقات",
        "contact-tag": "٠٣ — التواصل",
        "contact-title": "فلنتواصل <span class=\"gradient-text\">معاً</span>",
        "contact-subtitle": "هل أنت مهتم بالتعاون أم تريد فقط إلقاء التحية؟",
        "footer-text": "&copy; ٢٠٢٦ زيد. صُنع بكل شغف وبرمجة."
    }
};

(function initLanguage() {
    const langBtn = document.getElementById('langToggle');
    const heroNameEn = document.querySelector('.name-letters-en');
    const heroNameAr = document.querySelector('.name-letters-ar');
    
    function setLanguage(lang) {
        window.currentLanguage = lang;
        localStorage.setItem('portfolio_lang', lang);
        
        document.documentElement.setAttribute('lang', lang);
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            if (langBtn) langBtn.textContent = 'EN';
            if (heroNameEn) heroNameEn.style.display = 'none';
            if (heroNameAr) heroNameAr.style.display = 'block';
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            if (langBtn) langBtn.textContent = 'AR';
            if (heroNameEn) heroNameEn.style.display = 'block';
            if (heroNameAr) heroNameAr.style.display = 'none';
        }
        
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = translations[lang][key];
            if (translation) {
                if (key === 'doc-title') {
                    document.title = translation;
                } else {
                    el.innerHTML = translation;
                }
            }
        });
        
        const metaDesc = document.getElementById('metaDescription');
        if (metaDesc) {
            metaDesc.setAttribute('content', lang === 'ar' ? 
                "ملف زيد الشخصي — طالب برمجيات شغوف لديه خبرة في أنظمة الكمبيوتر وتطوير الواجهات الأمامية والشبكات وبايثون." :
                "Portfolio of Zaid — a passionate software student with expertise in computer systems, frontend development, networking, and Python.");
        }
    }
    
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const nextLang = window.currentLanguage === 'en' ? 'ar' : 'en';
            setLanguage(nextLang);
        });
    }
    
    const savedLang = localStorage.getItem('portfolio_lang') || 'en';
    setLanguage(savedLang);
})();
