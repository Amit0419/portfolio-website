// Amit Kumar Singh Portfolio - Enhanced Interactive JavaScript with Working Demos

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Amit Kumar Singh Portfolio - Loading with Working Demos...');
    
    // Mobile Navigation Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu with animation
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenu && navMenu) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // Enhanced Smooth Scrolling for Navigation Links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navbarHeight = 70;
                    const elementTop = targetSection.offsetTop;
                    const offsetPosition = Math.max(0, elementTop - navbarHeight);
                    
                    // Use native smooth scrolling first
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    navLinks.forEach(navLink => navLink.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });

    // Active Navigation Highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavigation() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }

    // Enhanced Navbar Background Change on Scroll
    const navbar = document.getElementById('navbar');
    
    function handleNavbarScroll() {
        if (navbar) {
            const scrolled = window.scrollY > 50;
            const isDark = document.documentElement.getAttribute('data-color-scheme') === 'dark' || 
                          (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
            
            if (scrolled) {
                navbar.style.background = isDark ? 'rgba(31, 33, 33, 0.98)' : 'rgba(252, 252, 249, 0.98)';
                navbar.style.boxShadow = 'var(--shadow-md)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = isDark ? 'rgba(31, 33, 33, 0.95)' : 'rgba(252, 252, 249, 0.95)';
                navbar.style.boxShadow = 'var(--shadow-xs)';
                navbar.style.backdropFilter = 'blur(10px)';
            }
        }
    }

    // Optimized scroll event handler with throttling
    let isScrolling = false;
    
    function handleScroll() {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                highlightNavigation();
                handleNavbarScroll();
                animateSkillBars();
                animateCounters();
                updateScrollProgress();
                isScrolling = false;
            });
            isScrolling = true;
        }
    }

    // Scroll Event Listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial calls
    highlightNavigation();
    handleNavbarScroll();

    // Animated Skill Progress Bars
    const skillItems = document.querySelectorAll('.skill-item');
    let skillsAnimated = false;

    function animateSkillBars() {
        const skillsSection = document.getElementById('skills');
        if (!skillsSection || skillsAnimated) return;
        
        const skillsSectionTop = skillsSection.offsetTop;
        const scrollPosition = window.scrollY + window.innerHeight;

        if (scrollPosition >= skillsSectionTop + 100) {
            skillsAnimated = true;
            
            skillItems.forEach((item, index) => {
                const level = item.getAttribute('data-level');
                const progressBar = item.querySelector('.skill-progress');
                
                if (progressBar && level) {
                    setTimeout(() => {
                        progressBar.style.width = level + '%';
                        setTimeout(() => {
                            progressBar.style.boxShadow = `0 0 20px rgba(var(--color-primary-rgb), 0.5)`;
                            setTimeout(() => {
                                progressBar.style.boxShadow = 'none';
                            }, 1000);
                        }, 2000);
                    }, index * 150);
                }
            });
        }
    }

    // Animated Counters for Hero Stats
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateCounters() {
        const heroSection = document.getElementById('home');
        if (!heroSection || statsAnimated) return;
        
        const heroSectionTop = heroSection.offsetTop;
        const scrollPosition = window.scrollY + window.innerHeight;

        if (scrollPosition >= heroSectionTop + 200) {
            statsAnimated = true;
            
            statNumbers.forEach(stat => {
                const targetText = stat.textContent;
                const targetNumber = parseInt(targetText);
                if (isNaN(targetNumber)) return;
                
                let currentNumber = 0;
                const increment = Math.ceil(targetNumber / 30);
                const timer = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= targetNumber) {
                        currentNumber = targetNumber;
                        stat.textContent = targetNumber + '+';
                        clearInterval(timer);
                    } else {
                        stat.textContent = currentNumber + '+';
                    }
                }, 50);
            });
        }
    }

    // Project Demo Functions - Working Implementation
    const demoModal = document.getElementById('demo-modal');
    const demoTitle = document.getElementById('demo-title');
    const demoContainer = document.getElementById('demo-container');
    const demoGithubLink = document.getElementById('demo-github-link');

    // Modal functions
    function showModal() {
        demoModal.classList.remove('hidden');
        demoModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Focus management
        demoModal.setAttribute('tabindex', '-1');
        demoModal.focus();
    }

    function closeDemo() {
        demoModal.classList.remove('show');
        demoModal.classList.add('hidden');
        document.body.style.overflow = '';
        
        // Clear demo container after animation
        setTimeout(() => {
            if (demoContainer) {
                demoContainer.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: var(--color-text-secondary);">Demo closed</div>';
            }
        }, 300);
    }

    // Make closeDemo globally available
    window.closeDemo = closeDemo;

    // Liquid Bowl Animation Demo
    function openLiquidDemo() {
        if (!demoTitle || !demoGithubLink || !demoContainer) return;
        
        demoTitle.textContent = 'Liquid Bowl Animation - Creative CSS';
        demoGithubLink.href = 'https://github.com/Amit0419';
        
        // Create liquid animation demo
        demoContainer.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; position: relative; overflow: hidden;">
                <div class="liquid-container" style="position: relative; width: 200px; height: 200px;">
                    <div class="liquid-bowl" style="
                        width: 200px;
                        height: 200px;
                        border-radius: 50%;
                        background: linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4);
                        background-size: 400% 400%;
                        animation: liquidFlow 4s ease-in-out infinite;
                        position: relative;
                        cursor: pointer;
                        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                        transform-style: preserve-3d;
                    ">
                        <div class="liquid-surface" style="
                            position: absolute;
                            top: 20%;
                            left: 10%;
                            right: 10%;
                            bottom: 20%;
                            border-radius: 50%;
                            background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 100%);
                            animation: ripple 3s ease-in-out infinite;
                        "></div>
                        <div class="bubble bubble1" style="
                            position: absolute;
                            width: 20px;
                            height: 20px;
                            background: rgba(255,255,255,0.6);
                            border-radius: 50%;
                            top: 30%;
                            left: 25%;
                            animation: bubble 6s ease-in-out infinite;
                        "></div>
                        <div class="bubble bubble2" style="
                            position: absolute;
                            width: 15px;
                            height: 15px;
                            background: rgba(255,255,255,0.4);
                            border-radius: 50%;
                            top: 60%;
                            right: 30%;
                            animation: bubble 4s ease-in-out infinite 1s;
                        "></div>
                    </div>
                </div>
                <div style="margin-top: 30px; text-align: center; color: white;">
                    <h4 style="margin: 0 0 10px 0; font-size: 18px;">Interactive Liquid Animation</h4>
                    <p style="margin: 0; opacity: 0.9; font-size: 14px;">Click the bowl to see color changes!</p>
                    <p style="margin: 5px 0 0 0; opacity: 0.7; font-size: 12px;">Pure CSS3 + JavaScript</p>
                </div>
            </div>
            
            <style>
                @keyframes liquidFlow {
                    0%, 100% { background-position: 0% 50%; transform: rotate(0deg) scale(1); }
                    25% { background-position: 100% 50%; transform: rotate(90deg) scale(1.05); }
                    50% { background-position: 100% 100%; transform: rotate(180deg) scale(1); }
                    75% { background-position: 0% 100%; transform: rotate(270deg) scale(1.05); }
                }
                
                @keyframes ripple {
                    0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.8; }
                    50% { transform: scale(1.2) rotate(180deg); opacity: 0.4; }
                }
                
                @keyframes bubble {
                    0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
                    50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
                }
                
                .liquid-bowl:hover {
                    animation-duration: 2s;
                    transform: scale(1.1);
                }
            </style>
        `;
        
        // Add click interaction
        setTimeout(() => {
            const liquidBowl = demoContainer.querySelector('.liquid-bowl');
            if (liquidBowl) {
                liquidBowl.addEventListener('click', function() {
                    const colors = [
                        'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4)',
                        'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c)',
                        'linear-gradient(45deg, #4facfe, #00f2fe, #43e97b, #38f9d7)',
                        'linear-gradient(45deg, #fa709a, #fee140, #ff9a9e, #fecfef)'
                    ];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    this.style.background = randomColor;
                    this.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 200);
                });
            }
        }, 100);
        
        showModal();
    }

    // E-commerce Demo
    function openEcommerceDemo() {
        if (!demoTitle || !demoGithubLink || !demoContainer) return;
        
        demoTitle.textContent = 'Alag E-commerce Platform - Product Showcase';
        demoGithubLink.href = 'https://github.com/Amit0419';
        
        demoContainer.innerHTML = `
            <div style="height: 100%; background: #f8f9fa; border-radius: 8px; overflow: auto;">
                <div style="background: white; padding: 15px; border-bottom: 1px solid #dee2e6; display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="margin: 0; color: #2c3e50;">🛒 Alag Store</h3>
                    <div style="display: flex; gap: 15px; align-items: center;">
                        <span id="cart-count" style="background: #e74c3c; color: white; padding: 5px 10px; border-radius: 15px; font-size: 12px;">Cart: 0</span>
                        <span id="cart-total" style="color: #27ae60; font-weight: bold;">₹0</span>
                    </div>
                </div>
                
                <div style="padding: 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px;">
                    <div class="product-card" data-price="799" style="background: white; border-radius: 10px; padding: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s ease;">
                        <div style="background: linear-gradient(45deg, #667eea, #764ba2); height: 80px; border-radius: 8px; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px;">📱</div>
                        <h4 style="margin: 0 0 5px 0; font-size: 14px; color: #2c3e50;">Smartphone Pro</h4>
                        <p style="margin: 0 0 10px 0; font-size: 12px; color: #7f8c8d;">Latest technology</p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold; color: #e74c3c;">₹799</span>
                            <button class="add-btn" style="background: #27ae60; color: white; border: none; padding: 5px 10px; border-radius: 5px; font-size: 12px; cursor: pointer;">Add</button>
                        </div>
                    </div>
                    
                    <div class="product-card" data-price="499" style="background: white; border-radius: 10px; padding: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s ease;">
                        <div style="background: linear-gradient(45deg, #4facfe, #00f2fe); height: 80px; border-radius: 8px; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px;">💻</div>
                        <h4 style="margin: 0 0 5px 0; font-size: 14px; color: #2c3e50;">Laptop Elite</h4>
                        <p style="margin: 0 0 10px 0; font-size: 12px; color: #7f8c8d;">High performance</p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold; color: #e74c3c;">₹499</span>
                            <button class="add-btn" style="background: #27ae60; color: white; border: none; padding: 5px 10px; border-radius: 5px; font-size: 12px; cursor: pointer;">Add</button>
                        </div>
                    </div>
                    
                    <div class="product-card" data-price="299" style="background: white; border-radius: 10px; padding: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s ease;">
                        <div style="background: linear-gradient(45deg, #fa709a, #fee140); height: 80px; border-radius: 8px; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px;">🎧</div>
                        <h4 style="margin: 0 0 5px 0; font-size: 14px; color: #2c3e50;">Headphones</h4>
                        <p style="margin: 0 0 10px 0; font-size: 12px; color: #7f8c8d;">Wireless audio</p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold; color: #e74c3c;">₹299</span>
                            <button class="add-btn" style="background: #27ae60; color: white; border: none; padding: 5px 10px; border-radius: 5px; font-size: 12px; cursor: pointer;">Add</button>
                        </div>
                    </div>
                    
                    <div class="product-card" data-price="399" style="background: white; border-radius: 10px; padding: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); cursor: pointer; transition: all 0.3s ease;">
                        <div style="background: linear-gradient(45deg, #43e97b, #38f9d7); height: 80px; border-radius: 8px; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px;">⌚</div>
                        <h4 style="margin: 0 0 5px 0; font-size: 14px; color: #2c3e50;">Smart Watch</h4>
                        <p style="margin: 0 0 10px 0; font-size: 12px; color: #7f8c8d;">Fitness tracking</p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: bold; color: #e74c3c;">₹399</span>
                            <button class="add-btn" style="background: #27ae60; color: white; border: none; padding: 5px 10px; border-radius: 5px; font-size: 12px; cursor: pointer;">Add</button>
                        </div>
                    </div>
                </div>
                
                <div style="padding: 15px; text-align: center; background: white; margin: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                    <p style="margin: 0 0 10px 0; color: #7f8c8d; font-size: 14px;">🚀 Features: Product Catalog • Shopping Cart • Responsive Design • User Authentication</p>
                    <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                        <span style="background: #3498db; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">React</span>
                        <span style="background: #e74c3c; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">HTML5</span>
                        <span style="background: #9b59b6; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">CSS3</span>
                        <span style="background: #f39c12; color: white; padding: 3px 8px; border-radius: 12px; font-size: 11px;">JavaScript</span>
                    </div>
                </div>
            </div>
        `;
        
        // Add interactive functionality
        setTimeout(() => {
            let cartCount = 0;
            let cartTotal = 0;
            
            const cartCountEl = demoContainer.querySelector('#cart-count');
            const cartTotalEl = demoContainer.querySelector('#cart-total');
            const productCards = demoContainer.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px)';
                    this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                });
                
                const addButton = card.querySelector('.add-btn');
                const price = parseInt(card.getAttribute('data-price'));
                
                addButton.addEventListener('click', function(e) {
                    e.stopPropagation();
                    
                    cartCount++;
                    cartTotal += price;
                    
                    cartCountEl.textContent = `Cart: ${cartCount}`;
                    cartTotalEl.textContent = `₹${cartTotal}`;
                    
                    this.textContent = 'Added ✓';
                    this.style.background = '#27ae60';
                    setTimeout(() => {
                        this.textContent = 'Add';
                    }, 1000);
                });
            });
        }, 100);
        
        showModal();
    }

    // Scroll to top function
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        showNotification('Welcome back to the top! 🏠', 'success');
    }

    // Make demo functions globally available
    window.openLiquidDemo = openLiquidDemo;
    window.openEcommerceDemo = openEcommerceDemo;
    window.scrollToTop = scrollToTop;

    // Modal event listeners
    if (demoModal) {
        // Close modal when clicking overlay
        const modalOverlay = demoModal.querySelector('.modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', closeDemo);
        }

        // Close modal when clicking close button
        const modalClose = demoModal.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', closeDemo);
        }

        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && demoModal.classList.contains('show')) {
                closeDemo();
            }
        });
    }

    // Enhanced Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const buttonText = submitButton.querySelector('.btn-text');
            const buttonIcon = submitButton.querySelector('.btn-icon');
            
            const formData = new FormData(contactForm);
            const name = formData.get('name').trim();
            const email = formData.get('email').trim();
            const subject = formData.get('subject').trim();
            const message = formData.get('message').trim();

            // Validation
            const validationErrors = [];
            
            if (!name || name.length < 2) {
                validationErrors.push('Please enter a valid name (at least 2 characters).');
            }
            
            if (!email || !isValidEmail(email)) {
                validationErrors.push('Please enter a valid email address.');
            }
            
            if (!subject || subject.length < 3) {
                validationErrors.push('Please enter a subject (at least 3 characters).');
            }
            
            if (!message || message.length < 10) {
                validationErrors.push('Please enter a message (at least 10 characters).');
            }

            if (validationErrors.length > 0) {
                showNotification(validationErrors.join('<br>'), 'error');
                return;
            }

            // Simulate form submission
            const originalText = buttonText.textContent;
            const originalIcon = buttonIcon.textContent;
            
            buttonText.textContent = 'Sending...';
            buttonIcon.textContent = '⏳';
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';

            // Create mailto link
            const mailtoLink = `mailto:amitk.singh.codes@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Amit,

${message}

Best regards,
${name}
${email}`)}`;

            setTimeout(() => {
                window.location.href = mailtoLink;
                
                showNotification('Thank you! Your email client has been opened. I\'ll respond as soon as possible! 🚀', 'success');
                contactForm.reset();
                buttonText.textContent = originalText;
                buttonIcon.textContent = originalIcon;
                submitButton.disabled = false;
                submitButton.style.opacity = '1';
                
                submitButton.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    submitButton.style.transform = 'scale(1)';
                }, 200);
            }, 1500);
        });
    }

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        return emailRegex.test(email);
    }

    // Enhanced notification system
    function showNotification(message, type) {
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✅' : '⚠️'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" aria-label="Close notification">&times;</button>
            </div>
        `;

        const notificationStyles = `
            position: fixed;
            top: 90px;
            right: 20px;
            z-index: 10000;
            min-width: 320px;
            max-width: 450px;
            border-radius: 12px;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            transform: translateX(110%);
            transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            font-size: 14px;
            line-height: 1.5;
            border: 1px solid;
            backdrop-filter: blur(10px);
        `;

        notification.style.cssText = notificationStyles;

        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, var(--color-success), var(--color-teal-400))';
            notification.style.color = 'var(--color-btn-primary-text)';
            notification.style.borderColor = 'var(--color-success)';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, var(--color-error), var(--color-red-400))';
            notification.style.color = 'var(--color-btn-primary-text)';
            notification.style.borderColor = 'var(--color-error)';
        }

        document.body.appendChild(notification);

        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });

        const notificationContent = notification.querySelector('.notification-content');
        notificationContent.style.cssText = `
            display: flex;
            align-items: flex-start;
            gap: 12px;
            padding: 16px 20px;
        `;

        const closeButton = notification.querySelector('.notification-close');
        closeButton.style.cssText = `
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            font-size: 20px;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.2s ease;
            flex-shrink: 0;
            margin-top: 2px;
        `;

        closeButton.addEventListener('click', () => {
            hideNotification(notification);
        });

        setTimeout(() => {
            if (notification.parentNode) {
                hideNotification(notification);
            }
        }, 6000);
    }

    function hideNotification(notification) {
        notification.style.transform = 'translateX(110%)';
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 400);
    }

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                if (entry.target.classList.contains('timeline-item')) {
                    setTimeout(() => {
                        entry.target.querySelector('.timeline-marker')?.classList.add('pulse');
                    }, 500);
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .timeline-item, .skill-category, .highlight-item');
    animateElements.forEach(element => {
        observer.observe(element);
    });

    // Enhanced smooth scroll for all internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#' || !href.startsWith('#')) return;
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = document.querySelector(href);
            if (targetSection) {
                const navbarHeight = 70;
                const elementTop = targetSection.offsetTop;
                const offsetPosition = Math.max(0, elementTop - navbarHeight);
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced project card interactions
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
            this.style.boxShadow = 'var(--shadow-lg)';
            
            if (this.classList.contains('featured')) {
                this.style.boxShadow = '0 20px 25px -5px rgba(var(--color-primary-rgb), 0.3), 0 10px 10px -5px rgba(var(--color-primary-rgb), 0.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'var(--shadow-sm)';
        });
    });

    // Add scroll progress indicator
    const scrollProgress = document.createElement('div');
    scrollProgress.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        width: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--color-primary), var(--color-teal-400));
        z-index: 1000;
        transition: width 0.1s ease-out;
        border-radius: 0 2px 2px 0;
    `;
    document.body.appendChild(scrollProgress);

    function updateScrollProgress() {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    }

    // Add dynamic styles for animations
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .project-card,
        .timeline-item,
        .skill-category,
        .highlight-item {
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .project-card.animate-in,
        .timeline-item.animate-in,
        .skill-category.animate-in,
        .highlight-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }

        .timeline-marker.pulse {
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.1);
            }
        }
    `;
    document.head.appendChild(animationStyle);

    // Initialize
    setTimeout(() => {
        animateSkillBars();
        animateCounters();
        updateScrollProgress();
    }, 500);

    // Welcome message
    setTimeout(() => {
        console.log('✨ Welcome to Amit Kumar Singh\'s Portfolio!');
        console.log('🎯 Working project demos are now available!');
        console.log('📧 Contact: amitk.singh.codes@gmail.com');
        console.log('🚀 Commerce background to coding success story!');
    }, 1000);

    console.log('🎯 Portfolio loaded successfully with working demos! 💪');
});