document.addEventListener('DOMContentLoaded', () => {
    // --- Burger Menu Functionality ---
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinks = document.querySelector('.nav-links');

    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            burgerMenu.classList.toggle('open');
        });

        // Close menu when a link is clicked (for single-page navigation)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    burgerMenu.classList.remove('open');
                }
            });
        });
    }

    // --- Testimonial Carousel ---
    const carousel = document.querySelector('.testimonial-carousel-wrapper');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const testimonialItems = Array.from(document.querySelectorAll('.testimonial-item'));
    const carouselDotsContainer = document.querySelector('.carousel-dots');
    let currentIndex = 0;
    let autoPlayInterval;

    if (carousel && prevBtn && nextBtn && testimonialItems.length > 0) {
        // Create dots
        testimonialItems.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            carouselDotsContainer.appendChild(dot);
        });
        const dots = Array.from(document.querySelectorAll('.carousel-dots .dot'));

        const updateCarousel = (animate = true) => {
            if (!animate) {
                carousel.style.transition = 'none';
            } else {
                carousel.style.transition = 'transform 0.5s ease-in-out';
            }
            carousel.style.transform = `translateX(-${currentIndex * 100}%)`;

            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });

            if (!animate) {
                carousel.offsetWidth; // Force a reflow
                carousel.style.transition = 'transform 0.5s ease-in-out';
            }
        };

        const goToSlide = (index) => {
            currentIndex = index;
            updateCarousel();
            resetAutoPlay();
        };

        const showNextSlide = () => {
            currentIndex = (currentIndex + 1) % testimonialItems.length;
            updateCarousel();
        };

        const showPrevSlide = () => {
            currentIndex = (currentIndex - 1 + testimonialItems.length) % testimonialItems.length;
            updateCarousel();
        };

        nextBtn.addEventListener('click', () => {
            showNextSlide();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', () => {
            showPrevSlide();
            resetAutoPlay();
        });

        const startAutoPlay = () => {
            autoPlayInterval = setInterval(showNextSlide, 6000);
        };

        const resetAutoPlay = () => {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        };

        updateCarousel(false);
        startAutoPlay();

        // Pause auto-play on hover
        carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        carousel.addEventListener('mouseleave', startAutoPlay);
    }

    // --- FAQ Section functionality ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('i');

            // Close other open FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.nextElementSibling.style.maxHeight = null;
                    otherQuestion.querySelector('i').classList.remove('fa-chevron-up');
                    otherQuestion.querySelector('i').classList.add('fa-chevron-down');
                }
            });

            // Toggle current FAQ
            question.classList.toggle('active');
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            } else {
                answer.style.maxHeight = answer.scrollHeight + "px";
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            }
        });
    });

    // --- Fade-in on Scroll ---
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });
});