document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. HUGE HERO COUNTDOWN TIMER (10 MINUTES WITH PERSISTENCE)
       ========================================================================== */
    const promoTimerCard = document.getElementById('promo-timer-card');
    const countdownEl = document.getElementById('countdown-huge');
    
    const COUNTDOWN_MS = 10 * 60 * 1000; // 10 minutes
    let abayEndTime = localStorage.getItem('abay_v3_promo_end');

    if (!abayEndTime) {
        abayEndTime = Date.now() + COUNTDOWN_MS;
        localStorage.setItem('abay_v3_promo_end', abayEndTime);
    } else {
        abayEndTime = parseInt(abayEndTime, 10);
    }

    function runTimer() {
        const now = Date.now();
        const difference = abayEndTime - now;

        if (difference <= 0) {
            clearInterval(timerInterval);
            if (promoTimerCard) promoTimerCard.classList.add('hidden');
            localStorage.removeItem('abay_v3_promo_end');
        } else {
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);
            
            const minStr = String(minutes).padStart(2, '0');
            const secStr = String(seconds).padStart(2, '0');
            
            if (countdownEl) {
                countdownEl.textContent = `${minStr}:${secStr}`;
            }
        }
    }

    runTimer();
    const timerInterval = setInterval(runTimer, 1000);


    /* ==========================================================================
       2. MOBILE HAMBURGER MENU TOGGLE
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }


    /* ==========================================================================
       3. INTERSECTION OBSERVER FOR SCROLL REVEALS
       ========================================================================== */
    const revealItems = document.querySelectorAll('.reveal-item');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });


    /* ==========================================================================
       4. SCROLL HIGHLIGHTING FOR NAVIGATION
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let currentId = '';
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentId}`) {
                link.classList.add('active');
            }
        });
    });

});
