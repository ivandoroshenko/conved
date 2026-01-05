# Mentor Home - Portfolio Landing Page

## Project Overview

A modern, responsive portfolio landing page for a construction/renovation company. This project demonstrates full-stack front-end development skills from design mockup to fully functional, production-ready website.

## Project Scope

**Converting PSD Design to Production-Ready Web Application**

- ✅ HTML5 semantic markup with proper accessibility
- ✅ Responsive CSS3 design (mobile-first approach)
- ✅ Vanilla JavaScript interaction and dynamic DOM manipulation
- ✅ Modern ES6+ code with optimization
- ✅ Automated Sass compilation pipeline

## Key Features

### 📱 Responsive Design
- Mobile-first responsive layout
- Breakpoints: 1600px, 1200px, 768px, 450px, 320px
- Hamburger menu for mobile navigation
- Touch-friendly interface

### 🎨 UI Components
- **Hero Slider** - Carousel with radio button navigation
- **Services Carousel** - Renovation project showcase
- **Image Gallery** - Popup slider for portfolio images
- **Testimonials** - Client reviews slider
- **Google Maps Integration** - Embedded location map
- **Social Links** - Footer social media integration

### ⚡ Performance Optimizations
- Semantic HTML5 markup (improved SEO)
- Single-source nav populated via JavaScript (DRY principle)
- No duplicate DOM elements
- Sass preprocessing for organized stylesheets
- Minified and optimized CSS output

### 🛠 Modern Development Stack
- **Markup:** HTML5 semantic elements
- **Styling:** SCSS with Sass compiler, CSS3 features
- **JavaScript:** ES6+ (arrow functions, const/let, destructuring, template literals)
- **Build Tools:** npm, Sass CLI with watch mode
- **Version Control:** Git

## Project Structure

```
d:\Dev\Mentor\home
├── index.html                 # Main entry point
├── package.json              # Project dependencies
├── README.md                 # This file
├── src/
│   └── scss/                 # SCSS source files
│       ├── main.scss         # Master file with imports
│       ├── _header.scss
│       ├── _nav-fix.scss
│       ├── _intro.scss
│       ├── _about.scss
│       ├── _services.scss
│       ├── _renov.scss
│       ├── _house.scss
│       ├── _option.scss
│       ├── _note.scss
│       ├── _footer.scss
│       ├── _fonts.scss
│       └── _normalise.scss
└── build/
    ├── css/
    │   ├── main.css          # Compiled stylesheet
    │   └── main.css.map      # Source map for debugging
    ├── js/
    │   └── main.js           # Application logic
    ├── img/                  # Images and assets
    └── fonts/                # Font files (Montserrat)
```

## Getting Started

### Prerequisites
- Node.js and npm installed

### Installation

```bash
# Install dependencies
npm install

# Start Sass watch mode
npm run sass:watch

# Compile once
npm run sass
```

### Development Workflow

1. Edit SCSS files in `src/scss/`
2. Sass automatically compiles to `build/css/main.css`
3. Edit HTML in `index.html`
4. Edit JavaScript in `build/js/main.js`
5. Open `index.html` in browser (live reload recommended)

## Code Quality

### Accessibility
- ✅ All images have descriptive alt text
- ✅ Semantic HTML5 markup
- ✅ Proper heading hierarchy
- ✅ ARIA labels where appropriate
- ✅ Keyboard navigation support

### Performance
- ✅ No inline styles (moved to CSS)
- ✅ No duplicate HTML (single source of nav)
- ✅ Optimized event listeners (fixed memory leaks)
- ✅ CSS source maps for debugging

### Code Standards
- ✅ ES6+ modern JavaScript
- ✅ SCSS best practices
- ✅ DRY principle (Don't Repeat Yourself)
- ✅ No console.log() in production

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Media Queries
- **SCSS** - Variables, mixins, nested rules
- **JavaScript ES6+** - Arrow functions, const/let, destructuring, template literals
- **Sass CLI** - CSS preprocessing
- **npm** - Package management

## Future Enhancements

- [ ] Add contact form with backend integration
- [ ] Implement image lazy loading
- [ ] Add service worker for offline support
- [ ] Implement analytics tracking
- [ ] Add dark mode toggle
- [ ] Internationalization (i18n)

## License

© 2025 Evatheme. All Rights Reserved.
