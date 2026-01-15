/**
 * Tommy Docks Order Fulfillment Proposal
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initSmoothScroll();
    initStickyHeader();
    initMobileNav();
    initPhaseCards();
    initROICalculator();
    initFAQAccordion();
    initContactForm();
    initBackToTop();
    initProgressBar();
    initScrollAnimations();
    initAnimatedCounters();
    initShareButton();
});

/**
 * Smooth Scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile nav if open
                const navMenu = document.getElementById('navMenu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

/**
 * Sticky Header with scroll effect
 */
function initStickyHeader() {
    const header = document.getElementById('header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScrollY = window.scrollY;
    });
}

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

/**
 * Phase Cards Accordion
 */
function initPhaseCards() {
    const phaseCards = document.querySelectorAll('.phase-card');

    phaseCards.forEach(card => {
        const header = card.querySelector('.phase-header');

        header.addEventListener('click', () => {
            const isActive = card.classList.contains('active');

            // Close all other cards (optional - remove for multi-open)
            // phaseCards.forEach(c => c.classList.remove('active'));

            // Toggle current card
            card.classList.toggle('active');
        });
    });

    // Open first card by default
    if (phaseCards.length > 0) {
        phaseCards[0].classList.add('active');
    }
}

/**
 * ROI Calculator with interactive slider
 */
function initROICalculator() {
    const slider = document.getElementById('orderVolume');
    const orderVolumeDisplay = document.getElementById('orderVolumeDisplay');
    const hoursSaved = document.getElementById('hoursSaved');
    const laborSavings = document.getElementById('laborSavings');
    const annualValue = document.getElementById('annualValue');
    const laborBreakdown = document.getElementById('laborBreakdown');
    const errorBreakdown = document.getElementById('errorBreakdown');
    const processingBreakdown = document.getElementById('processingBreakdown');
    const satisfactionBreakdown = document.getElementById('satisfactionBreakdown');
    const scalabilityBreakdown = document.getElementById('scalabilityBreakdown');
    const visibilityBreakdown = document.getElementById('visibilityBreakdown');
    const totalBreakdown = document.getElementById('totalBreakdown');

    if (!slider) return;

    // Base values at 150 orders/month
    const baseOrders = 150;
    const baseHoursLow = 88;
    const baseHoursHigh = 118;
    const hourlyRateLow = 30;
    const hourlyRateHigh = 40;

    function calculateROI(orders) {
        const scaleFactor = orders / baseOrders;

        // Hours saved scales with order volume
        const hoursLow = Math.round(baseHoursLow * scaleFactor);
        const hoursHigh = Math.round(baseHoursHigh * scaleFactor);

        // Monthly labor savings
        const monthlyLaborLow = hoursLow * hourlyRateLow;
        const monthlyLaborHigh = hoursHigh * hourlyRateHigh;

        // Annual calculations
        const annualLaborLow = monthlyLaborLow * 12;
        const annualLaborHigh = monthlyLaborHigh * 12;

        // Other benefits scale proportionally
        const errorLow = Math.round(18000 * scaleFactor);
        const errorHigh = Math.round(36000 * scaleFactor);

        const processingLow = Math.round(24000 * scaleFactor);
        const processingHigh = Math.round(48000 * scaleFactor);

        const satisfactionLow = Math.round(36000 * scaleFactor);
        const satisfactionHigh = Math.round(54000 * scaleFactor);

        const scalabilityLow = Math.round(36000 * scaleFactor);
        const scalabilityHigh = Math.round(48000 * scaleFactor);

        const visibilityLow = Math.round(15720 * scaleFactor);
        const visibilityHigh = Math.round(17700 * scaleFactor);

        // Total annual value
        const totalLow = annualLaborLow + errorLow + processingLow + satisfactionLow + scalabilityLow + visibilityLow;
        const totalHigh = annualLaborHigh + errorHigh + processingHigh + satisfactionHigh + scalabilityHigh + visibilityHigh;

        return {
            hoursLow, hoursHigh,
            monthlyLaborLow, monthlyLaborHigh,
            annualLaborLow, annualLaborHigh,
            errorLow, errorHigh,
            processingLow, processingHigh,
            satisfactionLow, satisfactionHigh,
            scalabilityLow, scalabilityHigh,
            visibilityLow, visibilityHigh,
            totalLow, totalHigh
        };
    }

    function formatCurrency(value) {
        if (value >= 1000000) {
            return '$' + (value / 1000000).toFixed(1) + 'M';
        } else if (value >= 1000) {
            return '$' + Math.round(value / 1000) + 'K';
        }
        return '$' + value.toLocaleString();
    }

    function formatRange(low, high) {
        return formatCurrency(low) + '-' + formatCurrency(high);
    }

    function updateDisplay() {
        const orders = parseInt(slider.value);
        const roi = calculateROI(orders);

        orderVolumeDisplay.textContent = orders;
        hoursSaved.textContent = roi.hoursLow + '-' + roi.hoursHigh;
        laborSavings.textContent = formatRange(roi.monthlyLaborLow, roi.monthlyLaborHigh);
        annualValue.textContent = formatRange(roi.totalLow, roi.totalHigh);

        laborBreakdown.textContent = formatCurrency(roi.annualLaborLow) + '-' + formatCurrency(roi.annualLaborHigh) + '/yr';
        errorBreakdown.textContent = formatCurrency(roi.errorLow) + '-' + formatCurrency(roi.errorHigh) + '/yr';
        processingBreakdown.textContent = formatCurrency(roi.processingLow) + '-' + formatCurrency(roi.processingHigh) + '/yr';
        satisfactionBreakdown.textContent = formatCurrency(roi.satisfactionLow) + '-' + formatCurrency(roi.satisfactionHigh) + '/yr';
        scalabilityBreakdown.textContent = formatCurrency(roi.scalabilityLow) + '-' + formatCurrency(roi.scalabilityHigh) + '/yr';
        visibilityBreakdown.textContent = formatCurrency(roi.visibilityLow) + '-' + formatCurrency(roi.visibilityHigh) + '/yr';
        totalBreakdown.textContent = formatCurrency(roi.totalLow) + '-' + formatCurrency(roi.totalHigh);
    }

    slider.addEventListener('input', updateDisplay);

    // Initialize with default value
    updateDisplay();

    // Save to localStorage
    slider.addEventListener('change', () => {
        localStorage.setItem('tommyDocks_orderVolume', slider.value);
    });

    // Load from localStorage
    const savedVolume = localStorage.getItem('tommyDocks_orderVolume');
    if (savedVolume) {
        slider.value = savedVolume;
        updateDisplay();
    }
}

/**
 * FAQ Accordion
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Contact Form with validation
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Clear previous errors
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.error-message').forEach(el => el.textContent = '');

        let isValid = true;

        // Validate required fields
        const requiredFields = ['name', 'email', 'company'];
        requiredFields.forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
                const errorEl = field.nextElementSibling;
                if (errorEl) {
                    errorEl.textContent = 'This field is required';
                }
            }
        });

        // Validate email format
        const emailField = form.querySelector('[name="email"]');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailField.value && !emailRegex.test(emailField.value)) {
            isValid = false;
            emailField.classList.add('error');
            const errorEl = emailField.nextElementSibling;
            if (errorEl) {
                errorEl.textContent = 'Please enter a valid email address';
            }
        }

        if (isValid) {
            // Submit form to FormSubmit
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            // Submit via fetch to FormSubmit
            const formData = new FormData(form);

            fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    formSuccess.classList.add('show');
                    form.reset();
                    setTimeout(() => {
                        formSuccess.classList.remove('show');
                    }, 5000);
                } else {
                    alert('There was an error sending your message. Please try again.');
                }
            })
            .catch(error => {
                alert('There was an error sending your message. Please try again.');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            });
        }
    });

    // Real-time validation feedback
    form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('error');
            } else {
                this.classList.remove('error');
            }
        });

        field.addEventListener('input', function() {
            this.classList.remove('error');
            const errorEl = this.nextElementSibling;
            if (errorEl && errorEl.classList.contains('error-message')) {
                errorEl.textContent = '';
            }
        });
    });
}

/**
 * Back to Top Button
 */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Progress Bar
 */
function initProgressBar() {
    const progressBar = document.getElementById('progressBar');

    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

/**
 * Scroll Animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    if (!animatedElements.length) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * Animated Number Counters
 */
function initAnimatedCounters() {
    // Case study stats
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    // ROI table numbers
    const roiNumbers = document.querySelectorAll('.animated-number[data-target]');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    function animateNumber(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            // Format based on element type
            if (element.classList.contains('animated-number')) {
                element.textContent = '$' + Math.round(current).toLocaleString();
            } else {
                element.textContent = Math.round(current);
            }
        }, 16);
    }

    // Observer for case study stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateNumber(entry.target, target, 1500);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(el => {
        statsObserver.observe(el);
    });

    // Observer for ROI table
    const roiObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate all numbers in the ROI table
                roiNumbers.forEach((el, index) => {
                    setTimeout(() => {
                        const target = parseInt(el.getAttribute('data-target'));
                        animateNumber(el, target, 1500);
                    }, index * 100);
                });
                roiObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const roiSection = document.getElementById('roi');
    if (roiSection) {
        roiObserver.observe(roiSection);
    }
}

/**
 * Utility function for debouncing
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility function for throttling
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Share Proposal Button - copies URL to clipboard
 */
function initShareButton() {
    const shareBtn = document.getElementById('shareProposal');

    if (!shareBtn) return;

    shareBtn.addEventListener('click', async () => {
        const url = window.location.href;
        const btnText = shareBtn.querySelector('span');
        const originalText = btnText.textContent;

        try {
            await navigator.clipboard.writeText(url);
            btnText.textContent = 'Link Copied!';
            shareBtn.classList.add('copied');

            setTimeout(() => {
                btnText.textContent = originalText;
                shareBtn.classList.remove('copied');
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = url;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);

            btnText.textContent = 'Link Copied!';
            shareBtn.classList.add('copied');

            setTimeout(() => {
                btnText.textContent = originalText;
                shareBtn.classList.remove('copied');
            }, 2000);
        }
    });
}
