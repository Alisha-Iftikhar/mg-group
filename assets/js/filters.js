// ============================================
// MJ GROUP - FILTERS JAVASCRIPT
// Station Search and Filter Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    const searchInput = document.querySelector('#stationSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const stationCards = document.querySelectorAll('.station-card');
    const resultsCount = document.querySelector('#resultsCount');

    let currentFilter = 'all';
    let currentSearch = '';

    // ============================================
    // SEARCH FUNCTIONALITY
    // ============================================
    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            currentSearch = e.target.value.toLowerCase();
            filterStations();
        });
    }

    // ============================================
    // FILTER BUTTONS
    // ============================================
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Update current filter
            currentFilter = this.getAttribute('data-filter');
            filterStations();
        });
    });

    // ============================================
    // FILTER LOGIC
    // ============================================
    function filterStations() {
        let visibleCount = 0;

        stationCards.forEach(card => {
            const stationName = card.getAttribute('data-name').toLowerCase();
            const stationBrand = card.getAttribute('data-brand').toLowerCase();
            const stationCity = card.getAttribute('data-city').toLowerCase();

            // Check search match
            const searchMatch =
                stationName.includes(currentSearch) ||
                stationBrand.includes(currentSearch) ||
                stationCity.includes(currentSearch);

            // Check filter match
            const filterMatch =
                currentFilter === 'all' ||
                stationBrand === currentFilter;

            // Show or hide card
            if (searchMatch && filterMatch) {
                card.style.display = 'flex';
                visibleCount++;

                // Add animation
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });

        // Update results count
        if (resultsCount) {
            resultsCount.textContent = `${visibleCount} station${visibleCount !== 1 ? 's' : ''} found`;
        }
    }

    // ============================================
    // INITIAL FILTER
    // ============================================
    if (stationCards.length > 0) {
        filterStations();
    }

});
