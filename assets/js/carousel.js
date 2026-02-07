// ============================================
// MJ GROUP - CAROUSEL JAVASCRIPT
// Image Carousel Functionality
// ============================================

class Carousel {
    constructor(element) {
        this.carousel = element;
        this.inner = element.querySelector('.carousel-inner');
        this.prevBtn = element.querySelector('.carousel-prev');
        this.nextBtn = element.querySelector('.carousel-next');

        // Store instance for external access
        element._carouselInstance = this;

        this.currentIndex = 0;
        this.autoPlayInterval = null;

        this.init();
    }

    // Helper to get current items
    get items() {
        return this.carousel.querySelectorAll('.carousel-item');
    }

    // Helper to get current indicators
    get indicators() {
        return this.carousel.querySelectorAll('.carousel-indicator');
    }

    init() {
        // Set up event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }

        // Indicator clicks - delegated or re-bound
        // We will delegate for robustness since indicators might be replaced
        const indicatorContainer = this.carousel.querySelector('.carousel-indicators');
        if (indicatorContainer) {
            indicatorContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('carousel-indicator')) {
                    const index = Array.from(this.indicators).indexOf(e.target);
                    if (index !== -1) this.goTo(index);
                }
            });
        }

        // Touch/swipe support
        this.setupTouchEvents();

        // Auto-play
        this.startAutoPlay();

        // Pause on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());

        // Show first item
        this.updateCarousel();
    }

    next() {
        if (this.items.length === 0) return;
        this.currentIndex = (this.currentIndex + 1) % this.items.length;
        this.updateCarousel();
    }

    prev() {
        if (this.items.length === 0) return;
        this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.updateCarousel();
    }

    goTo(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }

    updateCarousel() {
        // Move carousel
        const offset = -this.currentIndex * 100;
        this.inner.style.transform = `translateX(${offset}%)`;

        // Update indicators
        this.indicators.forEach((indicator, index) => {
            if (index === this.currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.next(), 5000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }

    setupTouchEvents() {
        let startX = 0;
        let endX = 0;

        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        this.carousel.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        });

        this.carousel.addEventListener('touchend', () => {
            const diff = startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    this.next();
                } else {
                    this.prev();
                }
            }
        });
    }
}

// Initialize all carousels on page load
document.addEventListener('DOMContentLoaded', function () {
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => new Carousel(carousel));
});
