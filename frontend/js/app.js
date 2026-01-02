// js/app.js (FINAL, CLEANED VERSION)

document.addEventListener('DOMContentLoaded', () => {

    /**
     * MODULE: HEADER & MOBILE MENU 
     */
    const header = document.querySelector(".header");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("open");
            hamburger.classList.toggle("open");
        });
    }

    document.querySelectorAll('#navLinks .nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                navLinks.classList.remove('open');
                hamburger.classList.remove('open');
            }
        });
    });


    /**
     * MODULE: ACTIVE PAGE LINK HIGHLIGHTER
     * Logic is updated for clean URLs.
     */
    try {
        const currentPath = window.location.pathname;
        document.querySelectorAll('.nav-links .nav-link').forEach(link => {
            const linkPath = new URL(link.href).pathname;
            if (linkPath === currentPath) {
                link.classList.add('active');
                return;
            }
            if (linkPath === '/articles/' && currentPath.startsWith('/articles/')) {
                link.classList.add('active');
            }
        });
    } catch (e) {
        console.error("Active Link Highlighter Error:", e);
    }


    /**
     * MODULE: TESTIMONIALS SLIDER (SWIPER.JS)
     */
    if (typeof Swiper !== 'undefined' && document.querySelector('.testimonials-slider')) {
        new Swiper('.testimonials-slider', {
            effect: 'fade',
            autoplay: { delay: 5000, disableOnInteraction: false },
            loop: true,
            grabCursor: true,
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        });
    }


    /**
     * MODULE: STATS COUNTER ANIMATION (WAYPOINTS)
     */
    if (typeof Waypoint !== 'undefined' && document.querySelectorAll('.counter').length > 0) {
        document.querySelectorAll('.counter').forEach(el => {
            new Waypoint({
                element: el,
                handler: function() {
                    const target = parseInt(el.textContent, 10);
                    animateValue(el, 0, target, 2000);
                    this.destroy();
                },
                offset: '90%'
            });
        });
    }
    function animateValue(el, start, end, duration) {
        let startTimestamp = null;
        const step = ts => {
            if (!startTimestamp) startTimestamp = ts;
            const p = Math.min((ts - startTimestamp) / duration, 1);
            el.textContent = Math.floor(p * (end - start) + start);
            if (p < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }


    /**
     * MODULE: HOMEPAGE LATEST JOURNAL
     * This section has the explanatory comments REMOVED to fix the visual bug.
     */
    const homeJournalGrid = document.getElementById('home-journal-grid');
    if (homeJournalGrid && typeof articlesData !== 'undefined') {
        const homeArticles = articlesData.slice(0, 3);
        homeJournalGrid.innerHTML = homeArticles.map(article => `
            <a href="/articles/${article.slug}/" class="article-card">
                <div class="card-image-wrapper">
                    <img src="${article.image}" alt="${article.title}">
                    <span class="category-tag">${article.category}</span>
                </div>
                <div class="card-content">
                    <h3>${article.title}</h3>
                    <p>${article.summary.substring(0, 80)}...</p>
                    <div class="card-meta">
                        <span><i class="fas fa-user-edit"></i> ${article.author.name}</span>
                        <span><i class="fas fa-clock"></i> ${article.readTime} min read</span>
                    </div>
                </div>
            </a>`).join('');
    }

});