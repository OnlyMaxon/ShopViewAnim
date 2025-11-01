(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        // Smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        if (navLinks.length) {
            navLinks.forEach(link => {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetSection = document.querySelector(targetId);

                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }

        // Navbar scroll effect
        let lastScroll = 0;
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;
                if (currentScroll > 100) {
                    navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                } else {
                    navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                }
                lastScroll = currentScroll;
            });
        }

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all product cards
        const productCards = document.querySelectorAll('.product-card');
        if (productCards.length) {
            productCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                card.style.transitionDelay = `${index * 0.1}s`;
                observer.observe(card);
            });
        }

        // Observe collection cards
        const collectionCards = document.querySelectorAll('.collection-card');
        if (collectionCards.length) {
            collectionCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                card.style.transitionDelay = `${index * 0.15}s`;
                observer.observe(card);
            });
        }

        // Cart button animation
        const cartBtn = document.querySelector('.cart-btn');
        const cartCount = document.querySelector('.cart-count');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                cartBtn.style.animation = 'none';
                setTimeout(() => {
                    cartBtn.style.animation = 'cartBounce 0.5s ease';
                }, 10);
            });
        }

        // Add cart bounce animation to stylesheet dynamically
        const style = document.createElement('style');
        style.textContent = `
            @keyframes cartBounce {
                0%, 100% { transform: scale(1); }
                25% { transform: scale(1.2) rotate(-5deg); }
                50% { transform: scale(1.1) rotate(5deg); }
                75% { transform: scale(1.15) rotate(-3deg); }
            }
        `;
        document.head.appendChild(style);

        // Quick view button functionality
        const quickViewBtns = document.querySelectorAll('.quick-view-btn');
        if (quickViewBtns.length) {
            quickViewBtns.forEach(btn => {
                btn.addEventListener('click', function (e) {
                    e.preventDefault();
                    const productCard = this.closest('.product-card');
                    const productNameEl = productCard ? productCard.querySelector('.product-name') : null;
                    const productName = productNameEl ? productNameEl.textContent : 'Product';

                    // Add animation effect
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                        alert(`Quick View: ${productName}\n\nThis would open a modal with product details in a full implementation.`);
                    }, 100);
                });
            });
        }

        // CTA Button click effect
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', function () {
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        }

        // Collection button click effect
        if (collectionCards.length) {
            collectionCards.forEach(card => {
                const btn = card.querySelector('.collection-btn');
                if (btn) {
                    btn.addEventListener('click', function (e) {
                        e.preventDefault();
                        const collectionTitleEl = this.closest('.collection-card') ? this.closest('.collection-card').querySelector('.collection-title') : null;
                        const collectionTitle = collectionTitleEl ? collectionTitleEl.textContent : 'Collection';
                        alert(`Exploring ${collectionTitle} collection...\n\nThis would navigate to the collection page in a full implementation.`);
                    });
                }
            });
        }

        // Search button functionality
        const searchBtn = document.querySelector('.search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                searchBtn.style.transform = 'rotate(360deg) scale(1.2)';
                searchBtn.style.transition = 'transform 0.5s ease';

                setTimeout(() => {
                    searchBtn.style.transform = 'scale(1)';
                    alert('Search functionality would be implemented here!');
                }, 500);
            });
        }

        // Parallax effect for hero decorations
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const decorations = document.querySelectorAll('.hero-decoration');
            decorations.forEach((decoration, index) => {
                const speed = 0.5 + (index * 0.1);
                decoration.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
            });
        });

        // Product card hover effect - add to wishlist animation
        if (productCards.length) {
            productCards.forEach(card => {
                card.addEventListener('mouseenter', function () {
                    const badge = this.querySelector('.product-badge');
                    if (badge) {
                        badge.style.transform = 'scale(1.1) rotate(-3deg)';
                        badge.style.transition = 'transform 0.3s ease';
                    }
                });

                card.addEventListener('mouseleave', function () {
                    const badge = this.querySelector('.product-badge');
                    if (badge) {
                        badge.style.transform = 'scale(1) rotate(0deg)';
                    }
                });
            });
        }

        // Add loading state simulation for images
        const placeholders = document.querySelectorAll('.product-placeholder');
        if (placeholders.length) {
            placeholders.forEach(placeholder => {
                placeholder.classList.add('loading');
                // Simulate image loading
                setTimeout(() => {
                    placeholder.classList.remove('loading');
                }, 500);
            });
        }

        // Dynamic greeting based on time of day
        function updateGreeting() {
            const hour = new Date().getHours();
            const heroSubtitle = document.querySelector('.hero-subtitle');

            if (heroSubtitle) {
                let greeting = 'New Season Collection';

                if (hour >= 5 && hour < 12) {
                    greeting = 'Good Morning - New Arrivals';
                } else if (hour >= 12 && hour < 18) {
                    greeting = 'Afternoon Inspiration';
                } else if (hour >= 18 && hour < 22) {
                    greeting = 'Evening Elegance';
                } else {
                    greeting = 'Late Night Shopping';
                }

                heroSubtitle.textContent = greeting;
            }
        }

        updateGreeting();

        // Add ripple effect to buttons
        function createRipple(event) {
            const button = event.currentTarget;
            const circle = document.createElement('span');
            const diameter = Math.max(button.clientWidth, button.clientHeight);
            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
            circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
            circle.classList.add('ripple');

            const ripple = button.getElementsByClassName('ripple')[0];
            if (ripple) {
                ripple.remove();
            }

            button.appendChild(circle);
        }

        // Add ripple styles
        const rippleStyle = document.createElement('style');
        rippleStyle.textContent = `
            .ripple {
                position: absolute;
                border-radius: 50%;
                background-color: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                pointer-events: none;
            }

            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }

            button {
                position: relative;
                overflow: hidden;
            }
        `;
        document.head.appendChild(rippleStyle);

        // Apply ripple effect to all buttons
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', createRipple);
        });

        // Animated counter for cart items
        function animateCartCount() {
            const countElement = document.querySelector('.cart-count');
            if (countElement) {
                countElement.style.animation = 'none';
                setTimeout(() => {
                    countElement.style.animation = 'pulse 0.5s ease';
                }, 10);
            }
        }

        // Scroll progress indicator
        function createScrollProgress() {
            const progressBar = document.createElement('div');
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                height: 3px;
                background: linear-gradient(90deg, var(--secondary-color), var(--accent-color));
                z-index: 10000;
                transition: width 0.1s ease;
            `;
            document.body.appendChild(progressBar);

            window.addEventListener('scroll', () => {
                const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (window.pageYOffset / windowHeight) * 100;
                progressBar.style.width = `${scrolled}%`;
            });
        }

        createScrollProgress();

        // Console message for developers
        console.log('%c🛍️ Welcome to FashnShop! ', 'background: #2d2d2d; color: #c9a961; font-size: 20px; padding: 10px; font-weight: bold;');
        console.log('%cBuilt with ❤️ and amazing animations', 'color: #666; font-size: 14px;');

        // Lazy loading simulation
        const lazyLoad = () => {
            const elements = document.querySelectorAll('[data-lazy]');
            elements.forEach(element => {
                if (element.getBoundingClientRect().top < window.innerHeight) {
                    element.classList.add('loaded');
                }
            });
        };

        window.addEventListener('scroll', lazyLoad);
        window.addEventListener('load', lazyLoad);
    });
})();
