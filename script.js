    // Mobile Menu Functionality
        function toggleMobileMenu() {
            const sidebar = document.querySelector('.mobile-sidebar');
            const overlay = document.querySelector('.overlay');
            
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
        }

        function closeMobileMenu() {
            const sidebar = document.querySelector('.mobile-sidebar');
            const overlay = document.querySelector('.overlay');
            
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Header background opacity on scroll
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            const scrolled = window.pageYOffset;
            const opacity = Math.min(0.95 + (scrolled / 1000) * 0.05, 1);
            header.style.background = `rgba(245, 245, 220, ${opacity})`;
        });

        // Create animated rejection/heartbreak particles
        function createDustParticle() {
            const particles = ['💔', '😢', '📱', '👻', '🚫', '💸', '🤡'];
            const dust = document.createElement('div');
            dust.className = 'dust-particle';
            dust.innerHTML = particles[Math.floor(Math.random() * particles.length)];
            dust.style.left = Math.random() * 100 + 'vw';
            dust.style.animationDuration = (Math.random() * 10 + 10) + 's';
            dust.style.animationDelay = Math.random() * 2 + 's';
            dust.style.fontSize = (Math.random() * 15 + 12) + 'px';
            
            document.body.appendChild(dust);
            
            setTimeout(() => {
                if (dust.parentNode) {
                    dust.remove();
                }
            }, 20000);
        }

        // Create particles periodically
        setInterval(createDustParticle, 4000);

        // Add entrance animations for sections
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }
            });
        }, observerOptions);

        // Observe all sections for animation
        document.querySelectorAll('.section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            observer.observe(section);
        });

        // Add CSS for fade in animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInUp {
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);

        // Add interactive hover effects
        document.querySelectorAll('.program-card, .research-card, .about-card, .value-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = this.style.transform.includes('scale') ? 
                    this.style.transform : this.style.transform + ' scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = this.style.transform.replace(' scale(1.02)', '');
            });
        });

        // Add click effects for CTA buttons
        document.querySelectorAll('.cta-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                // Create ripple effect
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255,255,255,0.6)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.left = (e.clientX - this.offsetLeft) + 'px';
                ripple.style.top = (e.clientY - this.offsetTop) + 'px';
                ripple.style.width = ripple.style.height = '20px';
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add ripple animation to CSS
        style.textContent += `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;

        // Add typing effect for the motto
        const motto = document.querySelector('.motto');
        const originalText = motto.textContent;
        motto.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                motto.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };

        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);

        // Add parallax effect to hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.1}px)`;
            }
        });

        // Add some motivational quotes that appear randomly
        const motivationalQuotes = [
            "Your worth isn't determined by their response time ⏰",
            "If they wanted to, they would 💯",
            "Stop making excuses for people who don't text back 📱",
            "Your energy is precious - invest it wisely 💎",
            "When someone shows you who they are, believe them ✨"
        ];

        function showRandomQuote() {
            const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
            
            const quoteEl = document.createElement('div');
            quoteEl.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, var(--primary-brown), var(--dust-brown));
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 8px 25px rgba(0,0,0,0.3);
                font-weight: 600;
                z-index: 9999;
                max-width: 300px;
                opacity: 0;
                transform: translateX(100%);
                transition: all 0.5s ease;
            `;
            quoteEl.textContent = quote;
            
            document.body.appendChild(quoteEl);
            
            // Animate in
            setTimeout(() => {
                quoteEl.style.opacity = '1';
                quoteEl.style.transform = 'translateX(0)';
            }, 100);
            
            // Animate out and remove
            setTimeout(() => {
                quoteEl.style.opacity = '0';
                quoteEl.style.transform = 'translateX(100%)';
                setTimeout(() => quoteEl.remove(), 500);
            }, 4000);
        }

        // Show a random motivational quote every 30 seconds
        setInterval(showRandomQuote, 30000);

        // Initialize all effects when page loads
        window.addEventListener('load', () => {
            // Add loaded class for any additional animations
            document.body.classList.add('loaded');
            
            // Show first quote after 5 seconds
            setTimeout(showRandomQuote, 5000);
        });