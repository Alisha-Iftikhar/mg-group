/**
 * MJ Group - Station Detail Logic
 * Handles dynamic content loading for station detail page
 */

const stationsData = {
    'tawakal-pso': {
        name: 'Tawakal Filling Station',
        brand: 'PSO',
        city: 'Gujranwala',
        address: 'Gujranwala to Sheikhupura Road, Kohlowala',
        phone: '0328-7788844',
        email: 'Miang.oiltraders@gmail.com',
        mapLink: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3380.3617995294053!2d74.15594997547491!3d32.086506073959825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f2b00642f252b%3A0x1edf87d5861fb1a1!2sPSO%20Tawakal%20filling%20station!5e0!3m2!1sen!2s!4v1767920763364!5m2!1sen!2s" width="600" height="310" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        image: 'assets/images/stations/pso_1.jpg',
        features: ['24/7 Service', 'Car Wash', 'Tyre Shop', 'Tuck Shop', 'Masjid', 'Rest Area'],
        gallery: [
            { src: 'assets/images/stations/pso-tawakal.png', title: 'Main Station View' },
            { src: 'assets/images/stations/pso_2.jpg', title: 'Car Wash' }, // Placeholder
            { src: 'assets/images/stations/pso_4.jpg', title: 'Tucks Shop' }, // Placeholder
            { src: 'assets/images/stations/pso_5.jpg', title: 'Station Lawn' }, // Placeholder
            // { src: 'assets/images/stations/pso_3.jfif', title: 'Tyre Shop' }, // Placeholder
            // { src: 'assets/images/stations/pso_6.jpg', title: 'Office' } // Placeholder
        ],
        coordinates: null
    },
    'shell-gujranwala': {
        name: 'Shell Gujranwala',
        brand: 'Shell',
        city: 'Gujranwala',
        address: 'Adjacent to Super Asia Factory, GT Road',
        phone: '0300-5303178',
        email: 'Miang.oiltraders@gmail.com',
        mapLink: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3379.4795130078132!2d74.19753!3d32.11035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f2b0fff36a6e5%3A0x7bf1993ff5b2a3f1!2sShell!5e0!3m2!1sen!2s!4v1767921271693!5m2!1sen!2s" width="600" height="310" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        image: 'assets/images/stations/shell_1.jpeg',
        features: ['24/7 Service', 'Oil Change', 'ATM Available'],
        gallery: [
            { src: 'assets/images/stations/shell_1.jpeg', title: 'Main Station View' },
            { src: 'assets/images/stations/shell_2.jpeg', title: 'Petrol Filling' },
            { src: 'assets/images/stations/shell_3.jpeg', title: 'Oil Change Bay' },
            { src: 'assets/images/stations/shell_5.jpeg', title: 'Car Wash Area' },
            { src: 'assets/images/stations/shell_9.jpeg', title: 'Tyre Shop' },
            { src: 'assets/images/stations/shell_11.jpeg', title: 'Tuck Shop' },
            { src: 'assets/images/stations/shell_12.jpeg', title: 'Lawn' },
            { src: 'assets/images/stations/shell_13.jpeg', title: 'Office' }
        ],
        coordinates: null
    },
    'yasin-sheikhupura': {
        name: 'Yasin Filling Station',
        brand: 'Shell',
        city: 'Sheikhupura',
        address: 'Opposite Punjab College, Sheikhupura',
        phone: '03005303178',
        email: 'Miang.oiltraders@gmail.com',
        mapLink: ' https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.7726126131533!2d73.93788807545951!3d31.72210587412229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3918c22616373a5f%3A0x918690dc04232d11!2sPunjab%20College%20Sheikhupura!5e0!3m2!1sen!2s!4v1767987397140!5m2!1sen!2s" width="600" height="310" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade',
        image: 'assets/images/stations/yaseen_2.jpeg',
        features: ['24/7 Service', 'Car Wash', 'Tyre Shop', 'Tuck Shop', 'Lawn'],
        gallery: [
            { src: 'assets/images/stations/shell_4.jpeg', title: 'Main Station View' },
            { src: 'assets/images/stations/shell_6.jpeg', title: 'Petrol Filling' },
            { src: 'assets/images/stations/shell_7.jpeg', title: 'Car Wash Area' },
            { src: 'assets/images/stations/shell_8.jpeg', title: 'Tyre Shop' },
            { src: 'assets/images/stations/yaseen_1.jpeg', title: 'Tuck Shop' },
            { src: 'assets/images/stations/yaseen_2.jpeg', title: 'Lawn' },
            { src: 'assets/images/stations/yaseen_3.jpeg', title: 'Office' }
        ],
      coordinates: null
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Get station ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const stationId = urlParams.get('id');

    if (stationId && stationsData[stationId]) {
        loadStationData(stationsData[stationId]);
    } else {
        console.warn('No valid station ID found');
    }
});

function loadStationData(data) {
    // Update Title & Breadcrumb data
    document.title = `${data.name} - MJ Group`;

    // Update Hero Section
    // Now using .hero class added to HTML
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) heroTitle.textContent = data.name;

    const heroBrandBadge = document.querySelector('.hero .badge');
    if (heroBrandBadge) {
        heroBrandBadge.textContent = data.brand;
        heroBrandBadge.className = `badge badge-${data.brand.toLowerCase()}`;
    }

    const heroAddress = document.querySelector('.hero p');
    if (heroAddress) {
        // Use HTML content to preserve the icon
        const iconHtml = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                style="display: inline; vertical-align: middle; margin-right: 0.5rem;">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        `;
        heroAddress.innerHTML = `${iconHtml} ${data.city}`;
    }

    // Update Hero Background Image
    const heroSection = document.querySelector('.hero');
    if (heroSection && data.image) {
        heroSection.style.background = `
            linear-gradient(135deg, rgba(10, 17, 40, 0.7) 0%, rgba(26, 31, 58, 0.85) 100%), 
            url('${data.image}') center/cover no-repeat
        `;
    }

    // Update Map Section
    const mapContentWrapper = document.querySelector('#location-map .map-content-wrapper');

    if (mapContentWrapper) {
       mapContentWrapper.innerHTML = `
            <div style="text-align: center; margin-bottom: 1rem;">
                <p style="text-align:right; margin-right:60px; padding-top:23px; color: var(--color-white);">${data.address}</p>
                 ${data.coordinates ? `<p style="margin-bottom: 1rem;  color: var(--color-gray-400); font-size: 0.875rem;">Lat/Lng: ${data.coordinates}</p>` : ''}
                 <div style="margin-bottom: 1.5rem; border-radius: 1rem; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                    <a href="${data.mapLink}" target="_blank" style="display: block; position: relative;">  
                          <iframe src="${data.mapLink}" style="width: 100%; height: 250px; object-fit: cover; opacity: 0.5;"></iframe>
                         <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--color-primary); padding: 1rem 2rem; border-radius: 2rem; display: flex; align-items: center; gap: 0.5rem; color: white; font-weight: bold;">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            Open in Google Maps
                        </div>
                    </a>
                 </div>
            </div>
        `;
    }

    // Update Contact Info in Sidebar
    const contactContentWrapper = document.querySelector('#contact-info .contact-content-wrapper');
    if (contactContentWrapper) {
        contactContentWrapper.innerHTML = `
            <div style="display: flex; align-items: flex-start; gap: 1rem;">
                <div style="width: 40px; height: 40px; background: rgba(251, 191, 36, 0.1); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-accent-yellow);">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                </div>
                <div>
                    <div style="font-weight: 600; color: var(--color-white); margin-bottom: 0.25rem;">Address</div>
                    <div style="color: var(--color-gray-300);">${data.address}</div>
                </div>
            </div>

            <div style="display: flex; align-items: flex-start; gap: 1rem;">
                <div style="width: 40px; height: 40px; background: rgba(251, 191, 36, 0.1); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-accent-yellow);">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                </div>
                <div>
                    <div style="font-weight: 600; color: var(--color-white); margin-bottom: 0.25rem;">Phone</div>
                    <a href="tel:${data.phone.replace(/[\s-]/g, '')}" style="color: var(--color-accent-yellow);">${data.phone}</a>
                </div>
            </div>

            <div style="display: flex; align-items: flex-start; gap: 1rem;">
                <div style="width: 40px; height: 40px; background: rgba(251, 191, 36, 0.1); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-accent-yellow);">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                </div>
                <div>
                     <div style="font-weight: 600; color: var(--color-white); margin-bottom: 0.25rem;">Email</div>
                     <a href="mailto:${data.email}" style="color: var(--color-gray-300);">${data.email}</a>
                </div>
            </div>
         `;
    }

    // Update Gallery
    // Find the carousel inner logic
    const carouselInner = document.querySelector('.carousel-inner');
    const carouselIndicators = document.querySelector('.carousel-indicators');

    if (carouselInner && data.gallery && data.gallery.length > 0) {
        // Clear existing items
        carouselInner.innerHTML = '';
        if (carouselIndicators) carouselIndicators.innerHTML = '';

        data.gallery.forEach((item, index) => {
            // Create Slide
            const slide = document.createElement('div');
            slide.className = `carousel-item ${index === 0 ? 'active' : ''}`;
            slide.innerHTML = `
                <img src="${item.src}" alt="${item.title}" style="height: 500px; object-fit: cover;">
                <div style="
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    padding: 2rem;
                    background: linear-gradient(to top, rgba(10, 17, 40, 0.95), transparent);
                ">
                    <h3 style="color: white; margin-bottom: 0.5rem;">${item.title}</h3>
                </div>
            `;
            carouselInner.appendChild(slide);

            // Create Indicator
            if (carouselIndicators) {
                const indicator = document.createElement('div');
                indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
                indicator.addEventListener('click', () => {
                    // Logic to switch slide would normally go here if indicators were interactive in this simple script
                    // For now, relies on carousel.js auto/click rotation which looks for .active classes
                    // We just rebuild the DOM structure here
                });
                carouselIndicators.appendChild(indicator);
            }
        });

        // Re-initialize carousel if instance exists
        const carouselEl = document.querySelector('.carousel');
        if (carouselEl && carouselEl._carouselInstance) {
            // Reset index to 0 for new gallery
            carouselEl._carouselInstance.goTo(0);
        }
    }
}
