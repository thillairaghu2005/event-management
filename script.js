(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* ----------------------------------------------------------------------
       1. Header Scroll State & Active Section Spy
       ---------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const observedSections = Array.from(document.querySelectorAll('main section[id]'));

    function updateHeaderOnScroll() {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 40);
    }

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                updateHeaderOnScroll();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });
    updateHeaderOnScroll();

    if ('IntersectionObserver' in window && observedSections.length > 0) {
        const navObserver = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (visible.length === 0) return;
            const activeId = visible[0].target.id;

            navLinks.forEach((link) => {
                const href = link.getAttribute('href') || '';
                const isMatch = href === `#${activeId}`;
                link.classList.toggle('is-active', isMatch);
                if (isMatch) {
                    link.setAttribute('aria-current', 'true');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }, {
            rootMargin: '-30% 0px -55% 0px',
            threshold: [0.1, 0.35, 0.6]
        });

        observedSections.forEach((section) => navObserver.observe(section));
    }

    /* ----------------------------------------------------------------------
       2. Accessible Mobile Navigation Drawer
       ---------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const primaryNav = document.getElementById('primary-nav');

    function setMenuOpen(open) {
        if (!mobileToggle || !primaryNav || !header) return;
        primaryNav.classList.toggle('is-open', open);
        header.classList.toggle('menu-open', open);
        document.body.classList.toggle('is-locked', open);
        mobileToggle.setAttribute('aria-expanded', String(open));
        mobileToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    if (mobileToggle && primaryNav) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!isOpen);
        });

        primaryNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && mobileToggle.getAttribute('aria-expanded') === 'true') {
                setMenuOpen(false);
                mobileToggle.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900 && mobileToggle.getAttribute('aria-expanded') === 'true') {
                setMenuOpen(false);
            }
        }, { passive: true });
    }

    /* ----------------------------------------------------------------------
       3. Restrained One-Shot Scroll Reveal (Respects Reduced Motion)
       ---------------------------------------------------------------------- */
    const revealItems = Array.from(document.querySelectorAll('.reveal'));
    if (!prefersReducedMotion.matches && 'IntersectionObserver' in window && revealItems.length > 0) {
        document.documentElement.classList.add('js-reveal-ready');
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealItems.forEach((item) => revealObserver.observe(item));
    }

    /* ----------------------------------------------------------------------
       4. Service CTA Pre-Selection into Contact Form
       ---------------------------------------------------------------------- */
    const eventTypeSelect = document.getElementById('eventType');
    document.querySelectorAll('.js-preselect-service').forEach((link) => {
        link.addEventListener('click', () => {
            const value = link.getAttribute('data-event-type');
            if (eventTypeSelect && value) {
                eventTypeSelect.value = value;
                clearFieldError(eventTypeSelect, 'eventType-error');
            }
        });
    });

    /* ----------------------------------------------------------------------
       5. Accessible Gallery & Highlights Lightbox Dialog
       ---------------------------------------------------------------------- */
    const galleryItems = [
        {
            src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?fm=webp&q=82&w=1400&auto=format&fit=crop',
            alt: 'Candlelit banquet dining tables dressed with white flowers',
            title: 'Reception Tablescape',
            subtitle: 'Studio Journal'
        },
        {
            src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?fm=webp&q=82&w=1400&auto=format&fit=crop',
            alt: 'Dramatic evening stage lighting shining over a live show audience',
            title: 'Live Production Lighting',
            subtitle: 'Studio Journal'
        },
        {
            src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?fm=webp&q=82&w=1400&auto=format&fit=crop',
            alt: 'Outdoor wedding reception setting with soft neutral floral styling',
            title: 'Ceremony Florals',
            subtitle: 'Studio Journal'
        },
        {
            src: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?fm=webp&q=82&w=1400&auto=format&fit=crop',
            alt: 'Candlelit reception table setting arranged with glassware and florals',
            title: 'Evening Table Styling',
            subtitle: 'Studio Journal'
        },
        {
            src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?fm=webp&q=82&w=1600&auto=format&fit=crop',
            alt: 'Grand ballroom wedding reception arranged with warm chandelier lighting',
            title: 'Grand Wedding',
            subtitle: 'The Plaza Hotel'
        },
        {
            src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?fm=webp&q=82&w=1600&auto=format&fit=crop',
            alt: 'Formal corporate gala dinner tables lined with floral runners',
            title: 'Corporate Gala',
            subtitle: 'Downtown Center'
        },
        {
            src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?fm=webp&q=82&w=1600&auto=format&fit=crop',
            alt: 'Live music stage performance lit for an evening concert audience',
            title: 'Summer Concert',
            subtitle: 'Open Air Arena'
        },
        {
            src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?fm=webp&q=82&w=1600&auto=format&fit=crop',
            alt: 'Outdoor evening dinner celebration beneath string lights at a private villa',
            title: 'Birthday Bash',
            subtitle: 'Private Villa'
        },
        {
            src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?fm=webp&q=82&w=1600&auto=format&fit=crop',
            alt: 'Evening banquet hall arranged for a formal award ceremony',
            title: 'Award Ceremony',
            subtitle: 'City Hall'
        }
    ];

    const lightbox = document.getElementById('lightbox-dialog');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxSubtitle = document.getElementById('lightbox-subtitle');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let activeIndex = 0;
    let lastTrigger = null;

    function renderLightbox(index) {
        activeIndex = (index + galleryItems.length) % galleryItems.length;
        const item = galleryItems[activeIndex];
        if (!item || !lightboxImg || !lightboxTitle || !lightboxSubtitle || !lightboxCounter) return;
        lightboxImg.src = item.src;
        lightboxImg.alt = item.alt;
        lightboxTitle.textContent = item.title;
        lightboxSubtitle.textContent = item.subtitle;
        lightboxCounter.textContent = `${activeIndex + 1} / ${galleryItems.length}`;
    }

    function openLightbox(index, trigger) {
        if (!lightbox || typeof lightbox.showModal !== 'function') return;
        lastTrigger = trigger || null;
        renderLightbox(index);
        lightbox.showModal();
        if (lightboxClose) lightboxClose.focus();
    }

    document.querySelectorAll('.lightbox-trigger').forEach((button) => {
        button.addEventListener('click', () => {
            const idx = Number.parseInt(button.getAttribute('data-lightbox-index') || '0', 10);
            if (!Number.isNaN(idx)) {
                openLightbox(idx, button);
            }
        });
    });

    if (lightbox) {
        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => lightbox.close());
        }
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', () => renderLightbox(activeIndex - 1));
        }
        if (lightboxNext) {
            lightboxNext.addEventListener('click', () => renderLightbox(activeIndex + 1));
        }

        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) {
                lightbox.close();
            }
        });

        lightbox.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                renderLightbox(activeIndex - 1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                renderLightbox(activeIndex + 1);
            }
        });

        lightbox.addEventListener('close', () => {
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        });
    }

    /* ----------------------------------------------------------------------
       6. Video Reel Info Dialog (Honest Placeholder Handling)
       ---------------------------------------------------------------------- */
    const videoDialog = document.getElementById('video-dialog');
    const videoPreviewTrigger = document.getElementById('video-preview-trigger');
    const videoInfoTrigger = document.getElementById('video-info-trigger');
    const videoDialogClose = document.getElementById('video-dialog-close');
    const videoDialogCta = document.getElementById('video-dialog-cta');
    let lastVideoTrigger = null;

    function openVideoDialog(trigger) {
        if (!videoDialog || typeof videoDialog.showModal !== 'function') return;
        lastVideoTrigger = trigger || null;
        videoDialog.showModal();
        if (videoDialogClose) videoDialogClose.focus();
    }

    if (videoPreviewTrigger) {
        videoPreviewTrigger.addEventListener('click', () => openVideoDialog(videoPreviewTrigger));
    }
    if (videoInfoTrigger) {
        videoInfoTrigger.addEventListener('click', () => openVideoDialog(videoInfoTrigger));
    }
    if (videoDialog) {
        if (videoDialogClose) {
            videoDialogClose.addEventListener('click', () => videoDialog.close());
        }
        if (videoDialogCta) {
            videoDialogCta.addEventListener('click', () => videoDialog.close());
        }
        videoDialog.addEventListener('click', (event) => {
            if (event.target === videoDialog) {
                videoDialog.close();
            }
        });
        videoDialog.addEventListener('close', () => {
            if (lastVideoTrigger && typeof lastVideoTrigger.focus === 'function') {
                lastVideoTrigger.focus();
            }
        });
    }

    /* ----------------------------------------------------------------------
       7. Contact Form Validation & Honest Non-Backend State
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    function setFieldError(input, errorId, message) {
        const errorEl = document.getElementById(errorId);
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
    }

    function clearFieldError(input, errorId) {
        const errorEl = document.getElementById(errorId);
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
    }

    if (contactForm && formStatus) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');

        const watchedFields = [
            [nameInput, 'name-error'],
            [emailInput, 'email-error'],
            [phoneInput, 'phone-error'],
            [eventTypeSelect, 'eventType-error'],
            [messageInput, 'message-error']
        ];

        watchedFields.forEach(([el, errId]) => {
            if (!el) return;
            el.addEventListener('input', () => clearFieldError(el, errId));
            el.addEventListener('change', () => clearFieldError(el, errId));
        });

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const eventType = eventTypeSelect ? eventTypeSelect.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';

            let firstInvalid = null;

            if (name.length < 2 && nameInput) {
                setFieldError(nameInput, 'name-error', 'Enter your full name.');
                firstInvalid = firstInvalid || nameInput;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!emailPattern.test(email) && emailInput) {
                setFieldError(emailInput, 'email-error', 'Enter a valid email address.');
                firstInvalid = firstInvalid || emailInput;
            }

            if (phone.length > 0 && phoneInput) {
                const phonePattern = /^[0-9+()\-.\s]{7,20}$/;
                if (!phonePattern.test(phone)) {
                    setFieldError(phoneInput, 'phone-error', 'Enter a valid phone number or leave blank.');
                    firstInvalid = firstInvalid || phoneInput;
                }
            }

            if (!eventType && eventTypeSelect) {
                setFieldError(eventTypeSelect, 'eventType-error', 'Choose an event type.');
                firstInvalid = firstInvalid || eventTypeSelect;
            }

            if (message.length < 10 && messageInput) {
                setFieldError(messageInput, 'message-error', 'Share at least a short description of your event.');
                firstInvalid = firstInvalid || messageInput;
            }

            if (firstInvalid) {
                formStatus.classList.add('is-error');
                formStatus.textContent = 'Review the highlighted fields before continuing.';
                firstInvalid.focus();
                return;
            }

            const selectedLabel = eventTypeSelect && eventTypeSelect.selectedIndex >= 0
                ? eventTypeSelect.options[eventTypeSelect.selectedIndex].text
                : eventType;

            const mailSubject = encodeURIComponent(`Event Enquiry: ${selectedLabel}`);
            const bodyLines = [
                `Name: ${name}`,
                `Email: ${email}`,
                phone ? `Phone: ${phone}` : null,
                `Event Type: ${selectedLabel}`,
                '',
                message
            ].filter((line) => line !== null);
            const mailBody = encodeURIComponent(bodyLines.join('\n'));
            const mailHref = `mailto:hello@eventsmanagement.com?subject=${mailSubject}&body=${mailBody}`;

            formStatus.classList.add('is-notice');

            const lead = document.createElement('span');
            lead.textContent = 'Your enquiry details passed validation, but this static site is not connected to a live submission backend yet. No message has been transmitted. ';

            const emailLink = document.createElement('a');
            emailLink.href = mailHref;
            emailLink.textContent = 'Open this enquiry in your email app';

            const tail = document.createElement('span');
            tail.textContent = '.';

            formStatus.appendChild(lead);
            formStatus.appendChild(emailLink);
            formStatus.appendChild(tail);
        });
    }
})();
