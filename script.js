/* ============================================================
   Yogesh Mehta Portfolio — script.js
   Vanilla JavaScript — all functionality preserved + WhatsApp config
   ============================================================ */

/* ----------------------------------------------------------
   WHATSAPP CONFIG — edit only this object to update the number
   ---------------------------------------------------------- */
const WA = {
  number:  '9779825368438',   // digits only, no + or spaces
  message: "Hi Yogesh, I saw your portfolio and I'd like to discuss a video editing project."
};

/* Builds the full wa.me URL */
function buildWaLink() {
  return `https://wa.me/${WA.number}?text=${encodeURIComponent(WA.message)}`;
}

/* Injects the WhatsApp href into every WA button/link on the page */
function initWhatsAppLinks() {
  const waLink = buildWaLink();
  const waIds = [
    'wa-hero-btn',      // Hero section primary CTA
    'wa-cta-btn',       // "Let's Work Together" section CTA
    'wa-contact-link',  // Contact section link
    'wa-float-btn'      // Floating bottom-right button
  ];
  waIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waLink;
  });
}

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    // 1. Inject WhatsApp links
    initWhatsAppLinks();

    // 2. Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 2500);

    // 3. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
    }, { passive: true });

    // 4. Mobile Menu Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu   = document.getElementById('nav-menu');

    navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        navToggle.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    });

    // Close mobile menu on nav-link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = 'auto';
        });
    });

    // 5. Active nav link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNav() {
        const scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionTop    = section.offsetTop - 120;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId     = section.getAttribute('id');
            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.toggle('active',
                        link.getAttribute('href') === `#${sectionId}`);
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });

    // 6. Scroll Reveal Animation (respects prefers-reduced-motion)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealElements = document.querySelectorAll('.reveal');

    // Staggered delay for sibling reveals
    revealElements.forEach(el => {
        const siblings = el.parentElement.querySelectorAll('.reveal');
        const index    = Array.from(siblings).indexOf(el);
        if (!prefersReduced) {
            el.style.transitionDelay = `${index * 0.08}s`;
        }
    });

    const revealOnScroll = () => {
        const winH = window.innerHeight;
        revealElements.forEach(el => {
            if (el.getBoundingClientRect().top < winH - 120) {
                el.classList.add('visible');
            }
        });
    };

    if (prefersReduced) {
        // Instantly show everything if motion is reduced
        revealElements.forEach(el => el.classList.add('visible'));
    } else {
        window.addEventListener('scroll', revealOnScroll, { passive: true });
        window.addEventListener('load',   revealOnScroll);
    }

    // 7. Counter Animation
    const counters       = document.querySelectorAll('.stat-number[data-target]');
    let counterStarted   = false;
    const statsSection   = document.querySelector('.stats-section');

    const animateCounter = (counter) => {
        const target   = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1800;
        const step     = target / (duration / 16);
        let current    = 0;

        const tick = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(tick);
            } else {
                counter.textContent = target;
            }
        };
        requestAnimationFrame(tick);
    };

    const startCounters = () => {
        if (counterStarted || !statsSection) return;
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            counterStarted = true;
            counters.forEach(c => animateCounter(c));
        }
    };

    window.addEventListener('scroll', startCounters, { passive: true });
    window.addEventListener('load',   startCounters);

    // 8. Portfolio Filter
    const filterBtns   = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const matches  = filter === 'all' || category === filter;

                if (matches) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity   = '1';
                        card.style.transform = 'translateY(0)';
                    }, 30);
                } else {
                    card.style.opacity   = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 280);
                }
            });
        });
    });

    // 9. Testimonial Slider
    const slides  = document.querySelectorAll('.testimonial-slide');
    const dots    = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentSlide = 0;
    let autoSlideTimer;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d   => d.classList.remove('active'));
        currentSlide = ((index % slides.length) + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function startAutoSlide() {
        clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(currentSlide - 1); startAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(currentSlide + 1); startAutoSlide(); });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => { showSlide(i); startAutoSlide(); });
        dot.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { showSlide(i); startAutoSlide(); }
        });
    });

    startAutoSlide();

    // 10. Back to Top Button
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.pageYOffset > 500);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 11. Smooth Scroll for all anchor links (excludes WA links that already open new tab)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href   = this.getAttribute('href');
            const target = href === '#' ? null : document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    // 12. Showreel video play interaction
    const videoPlayBtn   = document.querySelector('.video-play-btn');
    const showreelBox    = document.querySelector('.showreel-video');
    const showreelVideo  = document.querySelector('.showreel-video video');

    if (showreelBox && showreelBox.getAttribute('data-youtube-id')) {
        const triggerShowreelModal = () => {
            const ytid = showreelBox.getAttribute('data-youtube-id');
            const title = showreelBox.getAttribute('data-youtube-title');
            const meta = showreelBox.getAttribute('data-youtube-meta');
            const url = showreelBox.getAttribute('data-youtube-url');
            if (ytid && typeof openVideoModal === 'function') {
                openVideoModal(ytid, title, meta, url);
            }
        };

        if (videoPlayBtn) {
            videoPlayBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                triggerShowreelModal();
            });
        }
        showreelBox.addEventListener('click', triggerShowreelModal);
        showreelBox.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerShowreelModal();
            }
        });
    } else if (videoPlayBtn && showreelVideo) {
        const togglePlayBtn = () => {
            videoPlayBtn.style.opacity = '0';
            videoPlayBtn.style.pointerEvents = 'none';
            showreelVideo.controls = true;
        };

        videoPlayBtn.addEventListener('click', () => {
            showreelVideo.play();
            togglePlayBtn();
        });
        videoPlayBtn.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                showreelVideo.play();
                togglePlayBtn();
            }
        });

        showreelVideo.addEventListener('pause', () => {
            videoPlayBtn.style.opacity = '1';
            videoPlayBtn.style.pointerEvents = 'auto';
        });
    }

    // 13. Contact Form Handling
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            const submitBtn  = contactForm.querySelector('.btn-submit');
            const origHTML   = submitBtn.innerHTML;

            submitBtn.innerHTML  = '<span>Sending…</span><i class="fas fa-spinner fa-spin" aria-hidden="true"></i>';
            submitBtn.disabled   = true;

            // Simulate async submission — replace with a real backend/FormSubmit/EmailJS call
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check" aria-hidden="true"></i>';
                submitBtn.style.background = '#35453E';

                setTimeout(() => {
                    submitBtn.innerHTML      = origHTML;
                    submitBtn.style.background = '';
                    submitBtn.disabled       = false;
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // 14. Hero Parallax (disabled for reduced-motion users)
    if (!prefersReduced) {
        const heroText  = document.querySelector('.hero-text');
        const heroMedia = document.querySelector('.hero-media');

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            if (scrolled >= window.innerHeight) return;

            if (heroMedia) heroMedia.style.transform = `translateY(${scrolled * 0.18}px)`;
            if (heroText)  heroText.style.transform  = `translateY(${scrolled * 0.08}px)`;
        }, { passive: true });
    }

    // 15. Lazy image fade-in via IntersectionObserver
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '50px' });

        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.style.opacity    = '0';
            img.style.transition = 'opacity 0.5s ease';
            imageObserver.observe(img);
        });
    }

    // 16. Cursor trail (hero only, desktop only, no reduced-motion)
    const heroEl = document.querySelector('.hero');

    if (heroEl && !prefersReduced && window.matchMedia('(pointer: fine)').matches) {
        const trail = [];

        document.addEventListener('mousemove', e => {
            const dot = document.createElement('div');
            dot.style.cssText = `
                position:fixed;width:6px;height:6px;
                background:rgba(53,69,62,0.25);
                border-radius:50%;pointer-events:none;z-index:9999;
                left:${e.clientX}px;top:${e.clientY}px;
                transform:translate(-50%,-50%);transition:opacity 0.4s ease;
            `;
            document.body.appendChild(dot);
            trail.push(dot);

            if (trail.length > 12) {
                const old = trail.shift();
                old.style.opacity = '0';
                setTimeout(() => old.remove(), 400);
            }

            trail.forEach((el, i) => {
                el.style.opacity = (i / trail.length) * 0.6;
                el.style.transform = `translate(-50%,-50%) scale(${0.4 + (i / trail.length) * 0.6})`;
            });
        });
    }

    // 17. Video Modal for YouTube Showcase
    const videoModal    = document.getElementById('video-modal');
    const modalIframe   = document.getElementById('video-modal-iframe');
    const modalTitle    = document.getElementById('video-modal-title');
    const modalMeta     = document.getElementById('video-modal-meta');
    const modalYtLink   = document.getElementById('video-modal-yt-link');
    const modalCloseBtn = document.querySelector('.video-modal-close');
    const modalBackdrop = document.querySelector('.video-modal-backdrop');

    function openVideoModal(youtubeId, title, meta, url) {
        if (!videoModal || !modalIframe) return;
        modalIframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;
        if (modalTitle)  modalTitle.textContent = title || 'Featured Showcase Video';
        if (modalMeta)   modalMeta.textContent  = meta || 'Project Kura • Edited by Yogesh Mehta';
        if (modalYtLink) modalYtLink.href       = url || `https://www.youtube.com/watch?v=${youtubeId}`;

        videoModal.classList.add('active');
        videoModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        if (!videoModal || !modalIframe) return;
        videoModal.classList.remove('active');
        videoModal.setAttribute('aria-hidden', 'true');
        modalIframe.src = '';
        document.body.style.overflow = 'auto';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeVideoModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideoModal);

    window.addEventListener('keydown', e => {
        if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });

    // Attach click to all cards/triggers with data-youtube-id
    document.querySelectorAll('.project-card[data-youtube-id]').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.closest('a')) return;
            const ytid  = this.getAttribute('data-youtube-id');
            const title = this.getAttribute('data-youtube-title');
            const meta  = this.getAttribute('data-youtube-meta');
            const url   = this.getAttribute('data-youtube-url');
            if (ytid) {
                openVideoModal(ytid, title, meta, url);
            }
        });

        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const ytid  = this.getAttribute('data-youtube-id');
                const title = this.getAttribute('data-youtube-title');
                const meta  = this.getAttribute('data-youtube-meta');
                const url   = this.getAttribute('data-youtube-url');
                if (ytid) openVideoModal(ytid, title, meta, url);
            }
        });
    });

    // Console signature
    console.log('%c✨ Yogesh Mehta | Cinematic Videographer & Editor',
        'color:#35453E;font-size:14px;font-weight:bold;');
    console.log('%c📱 WhatsApp: +977 9825368438',
        'color:#35453E;font-size:12px;');
});