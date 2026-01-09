'use strict';

// WordPress-compatible wrapper - handles jQuery noConflict mode
(function (window, document) {
    'use strict';

    // Get jQuery from WordPress (handles noConflict mode)
    var $ = window.jQuery || null;

    var animationLog = {
        info: function () { console.info.apply(console, ['[Animations]'].concat([].slice.call(arguments))); },
        warn: function () { console.warn.apply(console, ['[Animations]'].concat([].slice.call(arguments))); },
        error: function () { console.error.apply(console, ['[Animations]'].concat([].slice.call(arguments))); }
    };

    var animationState = {
        scrollTrigger: false,
        pluginsInitialised: false
    };

    function setupGsapPlugins() {
        if (animationState.pluginsInitialised) {
            return;
        }

        if (typeof window === 'undefined' || typeof window.gsap === 'undefined') {
            animationLog.error('GSAP library not found. Animations disabled.');
            return;
        }

        if (typeof window.ScrollTrigger === 'undefined') {
            animationLog.warn('ScrollTrigger plugin unavailable. Running without scroll-based effects.');
            // We still mark pluginsInitialised so we don't keep trying.
            animationState.pluginsInitialised = true;
            return;
        }

        // Check if ScrollTrigger.batch exists (requires GSAP 3.12.0+)
        if (typeof window.ScrollTrigger.batch === 'undefined') {
            animationLog.warn('ScrollTrigger.batch() method not available. GSAP version may be too old. Requires 3.12.0+.');
            animationState.pluginsInitialised = true;
            return;
        }

        try {
            window.gsap.registerPlugin(window.ScrollTrigger);
            animationState.scrollTrigger = true;
            animationState.pluginsInitialised = true;
            animationLog.info('ScrollTrigger registered successfully.');
        } catch (error) {
            animationLog.error('Failed to register ScrollTrigger.', error);
        }
    }

    // Base inclusions per sponsorship type
    var baseInclusions = {
        'Standee': [
            'Standee placement in venue lobby',
            'High-traffic lobby visibility (pre & post show)',
            '2 complimentary tickets'
        ],
        'Standee Pro': [
            'Standee placement in lobby (premium spot)',
            'Pamphlet distribution to attendees (where permitted)',
            '2 complimentary tickets'
        ],
        'Projector Screen': [
            'Logo on projector screen pre & post show',
            'Brand showcased alongside event visuals',
            '4 complimentary tickets'
        ],
        'Wristband': [
            'Branded wristbands for all attendees',
            'Repeated exposure throughout the event',
            '6 complimentary tickets'
        ],
        'Title/Tour Sponsorship': [
            'Title sponsor presence across all tour venues',
            'Standee placement in lobby at every venue',
            'Stage announcements at all shows',
            'Complimentary tickets per city',
            'Instagram post + story on Millennial Events',
            'Brand feature in pre/post-show email (where applicable)',
            'Dedicated lobby table space for product demos'
        ]
    };

    // City-wise pricing data
    var pricingData = {
        'Washington DC': {
            'Standee': { price: '$750', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,350', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,350', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$3,750', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Boston': {
            'Standee': { price: '$850', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,400', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,400', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$4,250', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,700', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Atlanta': {
            'Standee': { price: '$550', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$900', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$900', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$2,625', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$3,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Montreal': {
            'Standee': { price: '$600', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,000', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,000', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$3,000', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$3,300', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Toronto': {
            'Standee': { price: '$1,000', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,650', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,650', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$5,000', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$7,500', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Vancouver': {
            'Standee': { price: '$700', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,150', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,150', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$3,000', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Los Angeles': {
            'Standee': { price: '$750', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,250', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,250', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$3,500', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'San Jose': {
            'Standee': { price: '$1,000', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,650', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,650', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$4,500', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$5,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Seattle': {
            'Standee': { price: '$1,000', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,650', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,650', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$3,500', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Chicago': {
            'Standee': { price: '$950', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,550', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,550', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$3,500', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,500', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'New York': {
            'Standee': { price: '$1,500', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$2,500', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$2,500', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$10,000', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$12,000', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        },
        'Dallas': {
            'Standee': { price: '$1,000', inclusions: baseInclusions['Standee'] },
            'Standee Pro': { price: '$1,650', inclusions: baseInclusions['Standee Pro'] },
            'Projector Screen': { price: '$1,650', inclusions: baseInclusions['Projector Screen'] },
            'Wristband': { price: '$4,000', inclusions: baseInclusions['Wristband'] },
            'Title/Tour Sponsorship': { price: '$4,500', inclusions: baseInclusions['Title/Tour Sponsorship'] }
        }
    };

    var showSchedule = {
        'Washington DC': {
            date: 'Fri, February 6',
            time: '8:30 PM',
            attendees: '1,500',
            venue: 'Cramton Auditorium'
        },
        'Boston': {
            date: 'Sat, February 7',
            time: '8:00 PM',
            attendees: '1,700',
            venue: 'Emerson Colonial Theatre'
        },
        'Atlanta': {
            date: 'Sun, February 8',
            time: '8:00 PM',
            attendees: '1,050',
            venue: 'Center Stage Theatre'
        },
        'Montreal': {
            date: 'Fri, February 13',
            time: '9:00 PM',
            attendees: '1,165',
            venue: 'Rialto Theatre'
        },
        'Toronto': {
            date: 'Sat, February 14',
            time: ['4:00 PM', '8:00 PM'],
            attendees: '3,172',
            venue: 'Meridian Hall'
        },
        'Vancouver': {
            date: 'Sun, February 15',
            time: '8:00 PM',
            attendees: '1,260',
            venue: 'Massey Theatre'
        },
        'Los Angeles': {
            date: 'Fri, February 20',
            time: '8:00 PM',
            attendees: '1,453',
            venue: 'Redondo Beach Performing Arts Center'
        },
        'San Jose': {
            date: 'Sat, February 21',
            time: '8:00 PM',
            attendees: '2,677',
            venue: 'San Jose Center for the Performing Arts'
        },
        'Seattle': {
            date: 'Sun, February 22',
            time: '8:00 PM',
            attendees: '2,130',
            venue: 'The 5th Avenue Theatre'
        },
        'Chicago': {
            date: 'Fri, February 27',
            time: '9:00 PM',
            attendees: '1,852',
            venue: 'Copernicus Center'
        },
        'New York': {
            date: 'Sat, February 28',
            time: '7:00 PM',
            attendees: '5,600',
            venue: 'Madison Square Garden Theatre'
        },
        'Dallas': {
            date: 'Sun, March 1',
            time: '8:00 PM',
            attendees: '2,386',
            venue: 'McFarlin Auditorium'
        }
    };

    function initAnimations() {
        if (typeof window.gsap === 'undefined') {
            animationLog.error('GSAP is not available on the window. Skipping animations.');
            return;
        }

        var gsap = window.gsap;

        var heroTimeline = gsap.timeline({
            defaults: { ease: 'power3.out', duration: 0.9 }
        });

        heroTimeline
            .from('.nav-container', { y: -40, opacity: 0, duration: 0.6, ease: 'power2.out' })
            .from('.hero-badge', { y: 24, opacity: 0 }, '-=0.3')
            .from('.hero-heading', { y: 48, opacity: 0 }, '-=0.2')
            .from('.hero-text', { y: 24, opacity: 0 }, '-=0.4')
            .from('.hero-buttons .btn-primary', { y: 16, opacity: 0 }, '-=0.4')
            .from('.hero-buttons .btn-secondary', { y: 16, opacity: 0 }, '-=0.35')
            .from('.hero-form-card', { x: 80, opacity: 0 }, '-=0.5');

        heroTimeline.from('.hero-form-card .form-input, .hero-form-card .form-textarea, .hero-form-card button', {
            opacity: 0,
            y: 12,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.4');

        if (!animationState.scrollTrigger || typeof window.ScrollTrigger === 'undefined') {
            animationLog.warn('ScrollTrigger unavailable. Hero animations ran; scroll-based animations skipped.');
            return;
        }

        var ScrollTrigger = window.ScrollTrigger;

        // Check if ScrollTrigger.batch exists before using it
        if (typeof ScrollTrigger.batch === 'undefined') {
            animationLog.warn('ScrollTrigger.batch() not available. Using fallback animation method.');
            // Fallback: Use regular ScrollTrigger.create for each element
            var statCards = document.querySelectorAll('.stat-card');
            if (statCards.length > 0) {
                gsap.set('.stat-card', { opacity: 0, rotateY: -90, transformPerspective: 800 });
                statCards.forEach(function(card, index) {
                    ScrollTrigger.create({
                        trigger: card,
                        start: 'top 85%',
                        once: true,
                        onEnter: function() {
                            gsap.to(card, {
                                opacity: 1,
                                rotateY: 0,
                                duration: 0.8,
                                ease: 'power2.out',
                                delay: index * 0.15
                            });
                        }
                    });
                });
            }

            var benefitCards = document.querySelectorAll('.benefit-card');
            if (benefitCards.length > 0) {
                gsap.set('.benefit-card', { opacity: 0, scale: 0.8, rotateX: 45, transformPerspective: 800 });
                benefitCards.forEach(function(card, index) {
                    ScrollTrigger.create({
                        trigger: card,
                        start: 'top 85%',
                        once: true,
                        onEnter: function() {
                            gsap.to(card, {
                                opacity: 1,
                                scale: 1,
                                rotateX: 0,
                                duration: 0.7,
                                ease: 'back.out(1.5)',
                                delay: index * 0.12
                            });
                        }
                    });
                });
            }
        } else {
            // Use ScrollTrigger.batch if available (GSAP 3.12.0+)
            gsap.set('.stat-card', { opacity: 0, rotateY: -90, transformPerspective: 800 });
            ScrollTrigger.batch('.stat-card', {
                start: 'top 85%',
                once: true,
                onEnter: function (batch) {
                    gsap.to(batch, {
                        opacity: 1,
                        rotateY: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        stagger: 0.15
                    });
                }
            });

            gsap.set('.benefit-card', { opacity: 0, scale: 0.8, rotateX: 45, transformPerspective: 800 });
            ScrollTrigger.batch('.benefit-card', {
                start: 'top 85%',
                once: true,
                onEnter: function (batch) {
                    gsap.to(batch, {
                        opacity: 1,
                        scale: 1,
                        rotateX: 0,
                        duration: 0.7,
                        ease: 'back.out(1.5)',
                        stagger: 0.12
                    });
                }
            });
        }

        gsap.set('.packages-card', { opacity: 0, y: 50 });
        ScrollTrigger.create({
            trigger: '.packages-card',
            start: 'top 80%',
            once: true,
            onEnter: function (self) {
                gsap.to('.packages-card', {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    onComplete: function () {
                        self.kill();
                    }
                });
            }
        });

        animationLog.info('Animations initialised with ScrollTrigger effects.');
    }

    function handlePopupSubmit(e) {
        e.preventDefault();
        var popup = document.getElementById('popup-overlay');
        if (popup) {
            popup.classList.add('hidden');
        }

        setTimeout(function () {
            var packagesSection = document.getElementById('packages');
            if (packagesSection) {
                packagesSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        alert('Thank you! We will contact you within 24 hours.');
        if (e.target && typeof e.target.reset === 'function') {
            e.target.reset();
        }
    }

    function updatePricing() {
        var citySelector = document.getElementById('city-selector');
        var typeSelector = document.getElementById('type-selector');
        var pricingDisplay = document.getElementById('pricing-display');
        var pricingPlaceholder = document.getElementById('pricing-placeholder');
        var priceAmount = document.getElementById('price-amount');
        var inclusionsList = document.getElementById('inclusions-list');
        var showDate = document.getElementById('show-date');
        var showTime = document.getElementById('show-time');
        var showAttendees = document.getElementById('show-attendees');
        var showVenue = document.getElementById('show-venue');

        if (!citySelector || !typeSelector || !pricingDisplay || !pricingPlaceholder ||
            !priceAmount || !inclusionsList || !showDate || !showTime || !showAttendees || !showVenue) {
            console.warn('[Pricing] Missing DOM references; cannot update pricing widget.');
            return;
        }

        var selectedCity = citySelector.value;
        var selectedType = typeSelector.value;

        if (!selectedCity || !selectedType) {
            pricingDisplay.style.display = 'none';
            pricingPlaceholder.style.display = 'block';
            return;
        }

        var cityData = pricingData[selectedCity];

        if (!cityData) {
            console.warn('[Pricing] No data configured for city:', selectedCity);
            pricingDisplay.style.display = 'none';
            pricingPlaceholder.style.display = 'block';
            return;
        }

        var data = cityData[selectedType];

        if (!data) {
            console.warn('[Pricing] No data configured for selection:', selectedCity, '/', selectedType);
            pricingDisplay.style.display = 'none';
            pricingPlaceholder.style.display = 'block';
            return;
        }

        priceAmount.textContent = data.price || 'TBD';

        var schedule = showSchedule[selectedCity];
        if (schedule) {
            showDate.textContent = schedule.date || 'TBD';
            var timeValue = schedule.time;
            if (Object.prototype.toString.call(timeValue) === '[object Array]') {
                timeValue = timeValue.join(' • ');
            }
            showTime.textContent = timeValue || 'TBD';
            showAttendees.textContent = schedule.attendees ? (schedule.attendees + ' expected') : 'TBD';
            showVenue.textContent = schedule.venue || 'TBD';
        } else {
            showDate.textContent = 'TBD';
            showTime.textContent = 'TBD';
            showAttendees.textContent = 'TBD';
            showVenue.textContent = 'TBD';
        }

        inclusionsList.innerHTML = '';
        (data.inclusions || []).forEach(function (inclusion) {
            var li = document.createElement('li');
            li.textContent = inclusion;
            inclusionsList.appendChild(li);
        });

        pricingDisplay.style.display = 'flex';
        pricingPlaceholder.style.display = 'none';
    }

    function bindPopupForm() {
        var popupForm = document.getElementById('popup-form');
        if (popupForm && !popupForm.dataset.boundSubmit) {
            popupForm.addEventListener('submit', handlePopupSubmit);
            popupForm.dataset.boundSubmit = 'true';
        }
    }

    function bindHeroForm() {
        var heroForm = document.getElementById('hero-form');
        if (heroForm && !heroForm.dataset.boundSubmit) {
            heroForm.addEventListener('submit', handleFormSubmit);
            heroForm.dataset.boundSubmit = 'true';
        }
    }

    function bindContactForm() {
        var contactForm = document.getElementById('contact-form');
        if (contactForm && !contactForm.dataset.boundSubmit) {
            contactForm.addEventListener('submit', handleFormSubmit);
            contactForm.dataset.boundSubmit = 'true';
        }
    }

    function bindPricingSelectors() {
        var citySelector = document.getElementById('city-selector');
        var typeSelector = document.getElementById('type-selector');

        if (citySelector && !citySelector.dataset.boundChange) {
            citySelector.addEventListener('change', updatePricing);
            citySelector.dataset.boundChange = 'true';
        }

        if (typeSelector && !typeSelector.dataset.boundChange) {
            typeSelector.addEventListener('change', updatePricing);
            typeSelector.dataset.boundChange = 'true';
        }
    }

    function bindNavLinks() {
        var navLinks = document.querySelectorAll('.nav-link');
        Array.prototype.forEach.call(navLinks, function (link) {
            if (link.dataset.boundClick) {
                return;
            }

            link.addEventListener('click', function (e) {
                e.preventDefault();
                var targetId = link.getAttribute('href');
                if (!targetId) {
                    return;
                }
                var targetEl = document.querySelector(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            });

            link.dataset.boundClick = 'true';
        });
    }

    function runEnhancements() {
        setupGsapPlugins();
        initAnimations();
        bindPopupForm();
        bindHeroForm();
        bindContactForm();
        bindPricingSelectors();
        bindNavLinks();
    }

    function onReady() {
        runEnhancements();
    }

    // Run on normal DOM load (for non-Elementor pages)
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onReady);
    } else {
        onReady();
    }

    // Elementor hook integration (main compatibility part)
    function setupElementorHooks() {
        if (!window.elementorFrontend || !window.elementorFrontend.hooks) {
            return;
        }

        // Run on every widget/section ready (global)
        window.elementorFrontend.hooks.addAction('frontend/element_ready/global', function () {
            runEnhancements();
        });
    }

    // Elementor fires a jQuery event on window; we listen via jQuery (WordPress-compatible)
    if ($ && typeof $.fn !== 'undefined') {
        $(window).on('elementor/frontend/init', function () {
            setupElementorHooks();
        });
    } else {
        // Fallback for when jQuery is not available
        window.addEventListener('elementor/frontend/init', setupElementorHooks, { once: true });
    }

})(window, document);

