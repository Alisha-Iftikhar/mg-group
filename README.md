# MJ Group - Fuel & Filling Stations Network Website

A premium, corporate-level website frontend for MJ Group's multi-brand filling stations network across Pakistan.

## 🌟 Features

- **5 Fully Responsive Pages**: Homepage, Stations Listing, Station Detail, About Us, Contact
- **Premium UI/UX Design**: Dark + Blue + Yellow color palette with glassmorphism effects
- **Smooth Animations**: Fade-in, slide-in, hover effects, and scroll animations
- **Interactive Components**: Image carousel, search & filter, form validation
- **Mobile-First Design**: Fully responsive across all devices
- **SEO Optimized**: Semantic HTML, meta tags, proper heading structure

## 📁 Project Structure

```
mgroup/
├── index.html                 # Homepage
├── stations.html              # Stations listing
├── station-detail.html        # Individual station details
├── about.html                 # About Us
├── contact.html               # Contact page
└── assets/
    ├── css/
    │   ├── main.css          # Design system & global styles
    │   └── components.css    # Reusable UI components
    ├── js/
    │   ├── main.js           # Core functionality
    │   ├── carousel.js       # Image carousel
    │   └── filters.js        # Station filtering
    └── images/               # All images organized by type
```

## 🚀 Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **Navigate**: Use the navigation menu to explore all pages
3. **Test Features**: Try the search, filters, carousel, and contact form

## 🎨 Design System

### Color Palette
- **Primary Dark**: `#0a1128`
- **Primary Navy**: `#1a1f3a`
- **Accent Blue**: `#2563eb`
- **Accent Yellow**: `#fbbf24`

### Typography
- **Primary Font**: Inter
- **Secondary Font**: Poppins

### Key Design Features
- Glassmorphism effects
- Gradient backgrounds
- Smooth animations
- Hover interactions
- Responsive grid system

## 📄 Pages Overview

### 1. Homepage
- Hero section with CTA buttons
- Services grid (Fuel, Oil Change, Car Wash, Tyre Service)
- Today's fuel prices
- Stations carousel
- Stats section with animated counters

### 2. Stations Listing
- Search functionality
- Brand filters (All, PSO, Shell, Yasin)
- Station cards with hover effects
- 3 demo stations with complete information

### 3. Station Detail
- Station hero banner
- Contact information
- Fuel prices breakdown
- Active offers
- Amenities icons
- Photo gallery

### 4. About Us
- Company profile
- Mission & Vision
- Core values (6 cards)
- Company timeline

### 5. Contact
- Contact form with validation
- Contact information cards
- Quick contact buttons (WhatsApp, Email, Call)
- Map placeholder
- Business hours

## ⚙️ JavaScript Features

- **Navbar**: Scroll-based transparency change
- **Mobile Menu**: Hamburger toggle with animation
- **Carousel**: Auto-play with navigation controls
- **Filters**: Live search and brand filtering
- **Animations**: Intersection Observer for scroll effects
- **Form Validation**: Contact form validation
- **Counters**: Animated number counting

## 📱 Responsive Design

- **Desktop**: 1024px+ (3-4 column grids)
- **Tablet**: 768px-1023px (2 column grids)
- **Mobile**: <768px (1 column, stacked layout)

## 🔧 Customization

### Adding New Stations
Edit `stations.html` and add a new station card:
```html
<div class="station-card" data-name="Station Name" data-brand="pso" data-city="City">
  <!-- Station card content -->
</div>
```

### Updating Fuel Prices
Edit the price values in `index.html` and `station-detail.html`:
```html
<div class="price-card-value">Rs 272.95</div>
```

### Changing Colors
Modify CSS custom properties in `assets/css/main.css`:
```css
:root {
  --color-primary-dark: #0a1128;
  --color-accent-yellow: #fbbf24;
  /* ... */
}
```

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Ready for Backend Integration

The website is structured for easy Laravel backend integration:

- Station data can be pulled from database
- Fuel prices can be updated dynamically
- Contact form ready for backend processing
- Search/filter can connect to API endpoints

## 📊 Station Data

### Tawakal Filling Station (PSO)
- **Location**: Gujranwala to Sheikhupura Road, Kohlowala
- **Phone**: 0328-7788844
- **Brand**: PSO

### Shell Gujranwala Filling Station
- **Location**: Adjacent to Super Asia Factory, GT Road Gujranwala
- **Phone**: 0300-5303178
- **Brand**: Shell

### Yasin Filling Station
- **Location**: Opposite Punjab College, Sheikhupura
- **Phone**: Contact for details
- **Brand**: Yasin

## 📝 Notes

- All images are AI-generated or placeholder graphics
- Map sections are placeholders ready for Google Maps API integration
- Contact form currently shows alert (ready for backend processing)
- All components are reusable and well-documented

## 🎯 Future Enhancements

- Google Maps API integration
- Real-time fuel price updates from API
- User authentication system
- Station management dashboard
- Online payment integration
- Mobile app version

## 📞 Contact

For questions or support regarding this website:
- **Email**: info@mjgroup.pk
- **Phone**: +92 328 7788844

---

**Built with ❤️ for MJ Group**  
© 2025 MJ Group. All rights reserved.
