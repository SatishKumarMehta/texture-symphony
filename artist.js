
    
        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(240, 235, 225, 0.92)';
                navbar.style.boxShadow = '0 4px 30px rgba(139, 121, 94, 0.15)';
            } else {
                navbar.style.background = 'rgba(245, 240, 230, 0.85)';
                navbar.style.boxShadow = '0 2px 25px rgba(74, 63, 58, 0.08)';
            }
        });

        // Scroll reveal animation
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });

        // Add loading animation
        window.addEventListener('load', function() {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Add subtle parallax effect to the artist image
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const artistImage = document.querySelector('.artist-image');
            const rate = scrolled * -0.3;
            
            if (artistImage) {
                artistImage.style.transform = `translateY(${rate}px) scale(1)`;
            }
        });
   