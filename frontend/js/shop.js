// js/shop.js (FINAL, CORRECTED VERSION)

document.addEventListener('DOMContentLoaded', () => {
    
    const productGridContainer = document.getElementById('product-grid-container');
    const yourPhoneNumber = '917416348777'; // This is correct

    if (productGridContainer && typeof productsData !== 'undefined') {
        
        function renderProducts() {
            productGridContainer.innerHTML = '';
            productsData.forEach(product => {
                const productCardHTML = `
                    <div class="product-card fade-in-up">
                        <div class="product-image-wrapper">
                            <!-- CHANGE: The image path is now root-relative, starting with a "/" -->
                            <img src="/${product.image}" alt="${product.name}">
                            ${product.isFeatured ? '<div class="featured-tag">Featured</div>' : ''}
                        </div>
                        <div class="product-content">
                            <p class="product-category">${product.category}</p>
                            <h3 class="product-name">${product.name}</h3>
                            <div class="product-rating">
                                <i class="fas fa-star"></i>
                                <span class="rating-text">${product.rating}</span>
                                <span class="reviews-text">(${product.reviews} reviews)</span>
                            </div>
                            <button class="enquire-btn" data-product-name="${product.name}">
                                <i class="fab fa-whatsapp"></i> Enquire Now
                            </button>
                        </div>
                    </div>
                `;
                productGridContainer.innerHTML += productCardHTML;
            });
            setupScrollAnimations();
        }
        
        renderProducts();

        // Event listener for WhatsApp works perfectly, no changes needed.
        productGridContainer.addEventListener('click', e => {
            const enquireButton = e.target.closest('.enquire-btn');
            if (enquireButton) {
                const productName = enquireButton.dataset.productName;
                const message = encodeURIComponent(`Hi, I'm interested in your product: ${productName}`);
                const whatsappUrl = `https://wa.me/${yourPhoneNumber}?text=${message}`;
                window.open(whatsappUrl, '_blank');
            }
        });
    }

    // On-scroll animation logic is fine, no changes needed.
    function setupScrollAnimations() {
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
    }
});