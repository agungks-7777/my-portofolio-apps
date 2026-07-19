document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       0. DARK / LIGHT MODE TOGGLE
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const html = document.documentElement;

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        if (theme === 'light') {
            themeIcon.className = 'fa-solid fa-sun';
            themeToggle.title = 'Switch to Dark Mode';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeToggle.title = 'Switch to Light Mode';
        }
    }

    // Init icon based on saved theme
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });


    const cursor = document.querySelector('.custom-cursor');
    const cursorOutline = document.querySelector('.custom-cursor-outline');
    
    if (cursor && cursorOutline) {
        document.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            // Direct position for the dot
            cursor.style.left = `${posX}px`;
            cursor.style.top = `${posY}px`;
            
            // Smooth delay tracking for the outer ring
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 250, fill: 'forwards' });
        });

        // Hover Effect on interactive elements
        const hoverElements = document.querySelectorAll('a, button, input, textarea, .skill-card, .project-card');
        hoverElements.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
                cursorOutline.classList.add('hovered');
            });
            elem.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
                cursorOutline.classList.remove('hovered');
            });
        });
    }

    /* ==========================================================================
       2. TYPING EFFECT
       ========================================================================== */
    const typingSpan = document.getElementById('typing');
    const professions = ['Frontend Developer', 'UI/UX Designer', 'Tech Enthusiast', 'Problem Solver'];
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        if (!typingSpan) return;
        const currentProf = professions[professionIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentProf.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster when deleting
        } else {
            typingSpan.textContent = currentProf.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        // Handle states
        if (!isDeleting && charIndex === currentProf.length) {
            // Pause at the end of word
            typingSpeed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }
    
    // Start typing
    if (typingSpan) {
        setTimeout(type, 1000);
    }

    /* ==========================================================================
       3. RESPONSIVE MOBILE MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileToggle && mobileNav) {
        const toggleMenu = () => {
            mobileToggle.classList.toggle('active');
            mobileNav.classList.toggle('open');
            document.body.classList.toggle('no-scroll');
        };

        mobileToggle.addEventListener('click', toggleMenu);

        // Close menu when clicking on a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('open');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    /* ==========================================================================
       4. NAVIGATION LINK ACTIVE ON SCROLL (IntersectionObserver)
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the main viewport
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    /* ==========================================================================
       5. PORTFOLIO FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                // Apply animation out
                card.style.transform = 'scale(0.8)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex';
                        // Trigger reflow
                        void card.offsetWidth;
                        card.style.transform = 'scale(1)';
                        card.style.opacity = '1';
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    /* ==========================================================================
       6. 3D TILT EFFECT ON CARDS
       ========================================================================== */
    const cards = document.querySelectorAll('.project-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            const cardWidth = cardRect.width;
            const cardHeight = cardRect.height;
            
            // Mouse coordinate relative to the card center
            const mouseX = e.clientX - cardRect.left - cardWidth / 2;
            const mouseY = e.clientY - cardRect.top - cardHeight / 2;
            
            // Calculate tilt angle (max 10 degrees)
            const angleX = -(mouseY / (cardHeight / 2)) * 10;
            const angleY = (mouseX / (cardWidth / 2)) * 10;
            
            card.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-8px)`;
            card.style.boxShadow = `0 15px 35px rgba(139, 92, 246, 0.25)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0) rotateY(0) translateY(0)';
            card.style.boxShadow = 'var(--glass-shadow)';
        });
    });

    /* ==========================================================================
       7. CONTACT FORM SUBMIT & MODAL (Formspree Integration)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal');

    if (contactForm && successModal && closeModalBtn) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;

            // Show loading state on button
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            try {
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Success — show modal and reset form
                    successModal.classList.add('open');
                    contactForm.reset();
                } else {
                    // Formspree returned an error
                    const data = await response.json();
                    const errMsg = data.errors
                        ? data.errors.map(err => err.message).join(', ')
                        : 'Terjadi kesalahan. Coba lagi nanti.';
                    alert('❌ Gagal: ' + errMsg);
                }
            } catch (err) {
                // Network/fetch error
                alert('❌ Koneksi gagal. Pastikan kamu terhubung ke internet dan coba lagi.');
            } finally {
                // Restore button state
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });

        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });

        // Close modal when clicking outside contents
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('open');
            }
        });
    }
});
