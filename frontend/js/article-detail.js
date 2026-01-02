// js/article-detail.js (FINAL - WITH CORRECT IMAGE PATHS)

document.addEventListener('DOMContentLoaded', () => {

    const mainContainer = document.getElementById('article-main-container');

    if (mainContainer && typeof articlesData !== 'undefined') {
        
        const pathParts = window.location.pathname.split('/').filter(part => part.length > 0);
        const articleSlug = pathParts.pop();

        const article = articlesData.find(a => a.slug === articleSlug);

        if (article) {
            document.title = `${article.title} | GetWellness`;
            document.querySelector('meta[name="description"]').setAttribute('content', article.summary);
            document.querySelector('link[rel="canonical"]').setAttribute('href', window.location.href);

            buildArticlePage(article);
            
            setupTableOfContents();
            setupActionButtons(article);
            setupScrollAnimations();
        } else {
            mainContainer.innerHTML = `
                <div class="container" style="padding: 100px 0; text-align: center; color: var(--color-light);">
                    <h1>404 - Article Not Found</h1>
                    <p>The article you are looking for might have been moved or does not exist.</p>
                    <a href="/articles/" class="btn btn-primary" style="margin-top: 20px;">Back to All Articles</a>
                </div>
            `;
        }
    }

    function buildArticlePage(article) {
        const relatedArticles = articlesData.filter(a => a.slug !== article.slug).slice(0, 2);
        const relatedArticlesHTML = relatedArticles.map(related => `
            <a href="/articles/${related.slug}/" class="related-article-card">
                <div class="related-image-wrapper">
                    <!-- CHANGE: Path is now root-relative, starting with a "/" -->
                    <img src="/${related.image}" alt="${related.title}">
                    <span class="related-category-tag">${related.category}</span>
                </div>
                <div class="related-content">
                    <h3>${related.title}</h3>
                    <div class="related-meta">
                        <span>${related.readTime} min read</span>
                        <span class="read-more-simple">Read more →</span>
                    </div>
                </div>
            </a>
        `).join('');

        const fullPageHTML = `
            <div class="article-page-container container">
                <nav class="breadcrumb-nav">
                    <a href="/">Home</a> <span class="separator">></span>
                    <a href="/articles/">Journal</a> <span class="separator">></span>
                    <span class="current-page">${article.title}</span>
                </nav>
                <div class="article-layout-grid">
                    <aside class="sidebar-sticky">
                        <div class="toc-widget">
                            <h3 class="toc-title"><i class="fas fa-list-ul"></i> Table of Contents</h3>
                            <nav id="toc-nav"></nav>
                        </div>
                    </aside>
                    <div class="main-article-column">
                        <article>
                            <header class="article-header">
                                <div class="article-category-tag">${article.category}</div>
                                <h1>${article.title}</h1>
                                <p class="excerpt">${article.summary}</p>
                                <div class="article-meta">
                                    <span><i class="fas fa-user"></i> By ${article.author.name}, ${article.author.credentials}</span>
                                    <span><i class="fas fa-calendar-alt"></i> ${article.date}</span>
                                    <span><i class="fas fa-clock"></i> ${article.readTime} min read</span>
                                </div>
                                <div class="action-buttons">
                                    <button id="share-btn"><i class="fas fa-share-alt"></i> Share</button>
                                    <button><i class="far fa-bookmark"></i> Save</button>
                                    <button id="print-btn"><i class="fas fa-print"></i> Print</button>
                                </div>
                            </header>
                            <!-- CHANGE: Path is now root-relative, starting with a "/" -->
                            <div class="article-main-image"><img src="/${article.image}" alt="${article.title}"></div>
                            <div class="tags-list">${article.tags.map(tag => `<span class="tag-item">#${tag}</span>`).join('')}</div>
                            <div class="article-body">${article.content.replace(/src="assets\//g, 'src="/assets/')}</div>
                        </article>
                        
                        <div class="author-bio-card fade-in-up">
                             <!-- CHANGE: Path is now root-relative, starting with a "/" -->
                             <img src="/${article.author.image}" alt="${article.author.name}" class="author-bio-image">
                             <div class="author-bio-content">
                                 <h4>About The Author</h4>
                                 <h3>${article.author.name}, ${article.author.credentials}</h3>
                                 <p>${article.author.bio}</p>
                             </div>
                        </div>

                        <section class="stay-connected-cta fade-in-up">
                            <div class="cta-icon-wrapper"><i class="fab fa-whatsapp"></i></div>
                            <h3>Stay Connected with Our Latest Insights</h3>
                            <p>Connect with us on WhatsApp to receive wellness tips, product recommendations, and health insights directly.</p>
                            <a href="https://wa.me/917416348777" target="_blank" class="btn btn-primary"><i class="fab fa-whatsapp"></i> Connect on WhatsApp</a>
                        </section>

                        <section class="related-articles-section fade-in-up">
                            <h2>Related Articles</h2>
                            <div class="related-articles-grid">${relatedArticlesHTML}</div>
                        </section>
                    </div>
                </div>
            </div>`;
        
        mainContainer.innerHTML = fullPageHTML;
    }

    // These helper functions do not need changes
    function setupTableOfContents() {
        const articleBody = document.querySelector('.article-body');
        const tocNav = document.getElementById('toc-nav');
        if (!articleBody || !tocNav) return;
        const headings = articleBody.querySelectorAll('h2, h3');
        if (headings.length === 0) {
            if(tocNav.parentElement) tocNav.parentElement.style.display = 'none';
            return;
        }
        const tocList = document.createElement('ul');
        tocList.className = 'toc-list';
        headings.forEach(heading => {
            const id = heading.id;
            if (!id) return;
            const listItem = document.createElement('li');
            listItem.className = `toc-list-item level-${heading.tagName.toLowerCase().substring(1)}`;
            const link = document.createElement('a');
            link.href = `#${id}`;
            link.textContent = heading.textContent;
            link.onclick = (e) => {
                e.preventDefault();
                document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            listItem.appendChild(link);
            tocList.appendChild(listItem);
        });
        tocNav.appendChild(tocList);
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');
                const tocLink = document.querySelector(`.toc-list-item a[href="#${id}"]`);
                if (tocLink) {
                    document.querySelectorAll('.toc-list-item.active').forEach(item => item.classList.remove('active'));
                    if (entry.isIntersecting) {
                        tocLink.parentElement.classList.add('active');
                    }
                }
            });
        }, { rootMargin: "0px 0px -80% 0px" });
        headings.forEach(heading => observer.observe(heading));
    }
    
    function setupActionButtons(article) {
        const shareBtn = document.getElementById('share-btn');
        const printBtn = document.getElementById('print-btn');
        if (shareBtn && navigator.share) {
            shareBtn.addEventListener('click', () => {
                navigator.share({
                    title: article.title,
                    text: article.summary,
                    url: window.location.href,
                }).catch(console.error);
            });
        } else if (shareBtn) {
            shareBtn.style.display = 'none';
        }
        if (printBtn) {
            printBtn.addEventListener('click', () => { window.print(); });
        }
    }
    
    function setupScrollAnimations() {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
    }
});