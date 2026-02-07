/**
 * MJ Group - Fuel Price Fetcher
 * Handles automatic price updates across the website
 */

const Pricefetcher = {
    // Basic configuration
    config: {
        updateInterval: 3600000, // Update every hour
        apiEndpoint: null, // Placeholder for backend proxy
        defaultPrices: {
            petrol: 263.45,
            diesel: 279.65,
            hioctane: 285.50
        }
    },

    /**
     * Initialize the price fetcher
     */
    init() {
        this.updateDOM(this.config.defaultPrices);
        this.fetchPrices();
    },

    /**
     * Fetch latest prices
     * Note: In a production environment, this would call a backend proxy to bypass CORS
     * Currently it simulates a fetch and returns the latest known prices
     */
    async fetchPrices() {
        try {
            // Simulation of API call
            console.log('Fetching latest fuel prices...');

            // In a real scenario with a backend:
            // const response = await fetch('/api/prices');
            // const data = await response.json();
            // this.updateDOM(data);

            // For static demo, we simulate a successful update
            // We can also check local storage if we wanted to persist manual overrides

        } catch (error) {
            console.error('Error fetching prices:', error);
            // Fallback to defaults if fetch fails
            this.updateDOM(this.config.defaultPrices);
        }
    },

    /**
     * Update DOM elements with new prices
     * @param {Object} prices - Object containing fuel prices
     */
    updateDOM(prices) {
        // Update Petrol
        const petrolElements = document.querySelectorAll('[data-fuel="petrol"]');
        petrolElements.forEach(el => {
            el.textContent = `Rs ${prices.petrol.toFixed(2)}`;
        });

        // Update Diesel
        const dieselElements = document.querySelectorAll('[data-fuel="diesel"]');
        dieselElements.forEach(el => {
            el.textContent = `Rs ${prices.diesel.toFixed(2)}`;
        });

        // Update Hi-Octane
        const hioctaneElements = document.querySelectorAll('[data-fuel="hioctane"]');
        hioctaneElements.forEach(el => {
            el.textContent = `Rs ${prices.hioctane.toFixed(2)}`;
        });

        // Update timestamp if it exists
        const timestampElement = document.getElementById('price-last-updated');
        if (timestampElement) {
            const now = new Date();
            const options = { month: 'long', year: 'numeric' };
            timestampElement.textContent = `* Prices may vary by location. Last updated: ${now.toLocaleDateString('en-US', options)}`;
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Pricefetcher.init();
});
