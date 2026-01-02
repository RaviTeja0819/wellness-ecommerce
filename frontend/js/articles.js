// js/articles.js (FINAL, REWRITTEN FOR NEW SLUG-BASED URLS)

document.addEventListener('DOMContentLoaded', () => {
    
    const featuredContainer = document.getElementById('featured-post-container');
    const listContainer = document.getElementById('articles-list-container');
    const recentPostsContainer = document.getElementById('recent-posts-container');

    if (typeof articlesData !== 'undefined' && articlesData.length > 0) {
        
        // --- 1. Populate the Unique Featured Post ---
        if (featuredContainer) {
            const featuredArticle = articlesData[0];
            const featuredPostHTML = `
                <div class="featured-post-unique fade-in-up">
                    <!-- CHANGE: Updated URL to the new slug format -->
                    <a href="/articles/${featuredArticle.slug}/" class="image-link">
                        <!-- CHANGE: Updated image path to be relative from the /articles/ folder -->
                        <img src="../${featuredArticle.image}" alt="${featuredArticle.title}">
                    </a>
                    <div class="featured-post-text">
                        <!-- CHANGE: Updated URL to the new slug format -->
                        <a href="/articles/${featuredArticle.slug}/"><h2>${featuredArticle.title}</h2></a>
                        <p class="summary">${featuredArticle.summary}</p>
                        <div class="meta-info">
                            <span><i class="fas fa-user-edit"></i> ${featuredArticle.author.name}</span>
                            <span><i class="fas fa-clock"></i> ${featuredArticle.readTime} min read</span>
                        </div>
                    </div>
                </div>`;
            featuredContainer.innerHTML = featuredPostHTML;
        }

        // --- 2. Populate the Main Article List ---
        if (listContainer) {
            listContainer.innerHTML = '';
            // We slice from article 1 onwards, as article 0 is the featured one.
            const remainingArticles = articlesData.slice(1); 
            remainingArticles.forEach(article => {
                const articleItemHTML = `
                    <div class="article-list-item fade-in-up">
                        <!-- CHANGE: Updated URL to the new slug format -->
                        <a href="/articles/${article.slug}/" class="article-list-item-image">
                            <!-- CHANGE: Updated image path to be relative -->
                            <img src="../${article.image}" alt="${article.title}">
                        </a>
                        <div class="article-list-item-content">
                            <!-- CHANGE: Updated URL to the new slug format -->
                            <a href="/articles/${article.slug}/"><h3>${article.title}</h3></a>
                            <div class="meta-info">
                                <span><i class="fas fa-user-edit"></i> ${article.author.name}</span>
                                <span><i class="fas fa-clock"></i> ${article.readTime} min read</span>
                            </div>
                        </div>
                    </div>`;
                listContainer.innerHTML += articleItemHTML;
            });
        }

        // --- 3. Populate the Recent Posts Sidebar ---
        if (recentPostsContainer) {
            recentPostsContainer.innerHTML = '';
            const recentPosts = articlesData.slice(0, 4); // Show the 4 most recent posts
            recentPosts.forEach(post => {
                const formattedDate = post.date || new Date().toLocaleDateString('en-GB');
                const recentPostHTML = `
                    <!-- CHANGE: Updated URL to the new slug format -->
                    <a href="/articles/${post.slug}/" class="recent-post-item fade-in-up">
                        <h4>${post.title}</h4>
                        <span class="post-date">${formattedDate}</span>
                    </a>`;
                recentPostsContainer.innerHTML += recentPostHTML;
            });
        }
    }

    // --- On-Scroll Animation Logic (Unchanged) ---
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.transitionDelay = `${index * 100}ms`;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const elementsToAnimate = document.querySelectorAll('.fade-in-up');
    elementsToAnimate.forEach(el => {
        animationObserver.observe(el);
    });

});