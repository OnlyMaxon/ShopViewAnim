# FashnShop - Your Style Destination 🛍️

A modern, animated fashion e-commerce website featuring stunning CSS animations and smooth interactions.

## ✨ Features

- **Animated Hero Section** with floating decorative elements and gradient circles
- **Interactive Product Cards** with hover effects, quick view overlays, and smooth transitions
- **Beautiful Collections Grid** with vibrant gradient backgrounds
- **Smooth Scroll Animations** that bring content to life as you scroll
- **Animated Navigation Bar** with underline hover effects
- **Shopping Cart** with animated badge counter
- **Responsive Design** that works seamlessly on all devices
- **Parallax Effects** on hero decorations
- **Ripple Effects** on button clicks
- **Dynamic Time-Based Greetings** that change based on the time of day

## 🎨 Animations Included

- Slide-down navbar animation on page load
- Fade-in and scale animations for hero content
- Floating animations for decorative circles
- Product card lift and shadow effects on hover
- Quick view button slide-up animation
- Badge pulse animation for cart counter
- Collection card content slide-up on hover
- Scroll progress indicator at the top of the page
- Staggered fade-in for product and feature cards
- Ripple effect on all button clicks

## 🚀 Getting Started

Simply open `index.html` in a web browser to view the fashion shop.

### Using a Local Server

For the best experience, serve the files using a local web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx serve

# Then visit http://localhost:8000
```

## 📁 File Structure

- `index.html` - Main HTML structure
- `styles.css` - All styling and CSS animations
- `script.js` - Interactive JavaScript functionality

## 🎯 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Advanced animations, transitions, and modern styling
- **JavaScript** - Interactive functionality and scroll effects
- **Google Fonts** - Playfair Display and Poppins fonts

## 💡 Key Highlights

- **No framework dependencies** - Pure HTML, CSS, and JavaScript
- **Modern CSS techniques** including Grid, Flexbox, and CSS Variables
- **Smooth 60fps animations** optimized for performance
- **Accessible design** with proper semantic HTML
- **Mobile-first responsive approach**

## 🌟 Browser Support

Works best in modern browsers that support:
- CSS Grid
- CSS Flexbox
- CSS Custom Properties (Variables)
- CSS Animations and Transitions
- Intersection Observer API

---

Built with ❤️ and amazing animations

## ✅ Recent small improvements (applied)

- Added a meta description and favicon link in `index.html` for better SEO and branding.
- Wrapped the main page content in a semantic `<main>` element and added ARIA label for the navigation.
- Added `type="button"` to interactive buttons to prevent accidental form submission.
- Added `defer` to the script include to improve loading behavior.
- Wrapped `script.js` in a safe IIFE + DOMContentLoaded handler and added null-checks to avoid runtime errors.
- Added accessibility-focused CSS rules (`:focus-visible`) and `prefers-reduced-motion` support.

These are small, low-risk changes that improve accessibility, performance, and robustness without altering the site's look and feel.