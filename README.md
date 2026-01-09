# Dr. Santosh Patidar - Professional Website

## Project Overview
This is a modern, professional website for Dr. Santosh Patidar, a business coach and motivational speaker. The website showcases his services, events, and testimonials with a sophisticated design and smooth animations.

## Project Structure

### Core Files
- **`index.html`** - Main HTML structure and content
- **`styles.css`** - Complete styling with modern design system
- **`script.js`** - Interactive animations and effects using GSAP
- **`assets/`** - Image gallery and visual assets

### Assets Directory
- **`hero-cutout.png`** - Main hero image of Dr. Santosh Patidar
- **`portrait-1.jpg`** - Portrait image used in event section
- **`stage-1.jpg` to `stage-6.jpg`** - Stage performance images
- **`full-1.jpg`, `full-2.jpg`** - Full-body images for gallery
- **`1761142048887.mp4`** - Home page hero section background video
- **`1763755271294.mp4`** - About page hero section background video

## Feature Mapping

| Feature | File Location | Description |
| --- | --- | --- |
| Hero background videos | `index.html`, `about.html`, `styles.css`, `about.css`, `1761142048887.mp4`, `1763755271294.mp4` | Autoplaying, muted video loops with overlay for clarity and particle canvas layered above |
| Particle canvas | `index.html`, `script.js` | Interactive glow particle system behind hero content |
| Hero text animation | `index.html`, `script.js` | Character and word reveal animation for hero headline and subtitle |
| About hero image slider | `about.html`, `about.css`, `about.js` | Two-column hero with rotating highlight images cycling every 5 seconds |
| Navigation bar | `index.html`, `styles.css` | Sticky navigation with responsive collapsible menu |
| Services focus grid | `index.html`, `styles.css` | Responsive pill grid highlighting service areas |
| Gallery | `index.html`, `styles.css`, `script.js` | Animated Ken Burns style gallery grid |
| Events card | `index.html`, `styles.css` | Highlighted upcoming event with CTA buttons |
| Testimonial slider | `index.html`, `styles.css` | Single-review carousel with image, rating, and bordered card layout |
| Mentor hero highlight | `index.html`, `styles.css` | Full-width featured image spotlight with hover interaction |

## Key Features

### 1. Modern Design System
- **Color Palette**: Dark theme with gold (#F2D24B) and ruby (#C21F30) accents
- **Typography**: Inter font family with DM Serif Display for headings
- **Layout**: Responsive grid system with mobile-first approach

### 2. Interactive Elements
- **Magnetic Buttons**: Buttons that follow mouse movement
- **Particle Background**: Animated canvas with interactive particles
- **Smooth Scrolling**: Lenis library for enhanced scroll experience
- **Marquee Animation**: Company logos with hover speed control

### 3. GSAP Animations
- **Hero Text Animation**: Character-by-character reveal with 3D rotation
- **Scroll Triggers**: Elements animate in as user scrolls
- **Gallery Effects**: Ken Burns effect on images
- **Section Headings**: Word-by-word animation on scroll

### 4. Content Sections
- **Hero Section**: Main value proposition with CTA buttons
- **About Section**: Professional description with stage images
- **Services Grid**: 8 key service areas as pills
- **Gallery**: 6 images showcasing Dr. Patidar's work
- **Events**: Featured event with booking functionality
- **Testimonials**: Carousel slider showcasing client reviews with ratings
- **Final CTA**: Call-to-action for engagement

## Technical Implementation

### Dependencies
- **GSAP 3.12.5**: Animation library with ScrollTrigger
- **Lenis 1.1.13**: Smooth scrolling library
- **Google Fonts**: Inter and DM Serif Display

### Key JavaScript Features
- **Particle System**: 80 interactive particles with mouse repulsion
- **Text Splitting**: Custom implementation for character/word animations
- **Responsive Canvas**: High-DPI support for particle background
- **Performance Optimized**: RequestAnimationFrame loops

### CSS Features
- **CSS Grid**: Modern layout system
- **CSS Variables**: Consistent color system
- **Backdrop Filters**: Glass morphism effects
- **Responsive Design**: Mobile-first approach with breakpoints

## Business Information

### Dr. Santosh Patidar's Services
1. Leadership Training
2. Corporate Coaching
3. Business Strategy & Growth
4. Personal Development
5. Entrepreneurial Mindset
6. Academic Sessions for Institutions
7. Motivation & Confidence Building
8. Business & MLM Strategies

### Featured Event
- **Date**: 14th September 2025
- **Time**: 11:30 AM
- **Location**: Hotel Shuddh Shri, Cosmos Mall Road, Nanakheda, Ujjain

### Target Audience
- Professionals
- Entrepreneurs
- Students
- Corporate teams
- Academic institutions

## Current Status
✅ **Complete and Functional**
- All animations working
- Responsive design implemented
- Professional content structure
- Modern UI/UX design
- Performance optimized
- Smooth scrolling configured with Lenis helper classes
- Lenis and ScrollTrigger now synced to prevent scroll stalls
- Hero intro section now showcases a full-width featured image

## Recent Updates
- 2025-11-22: Synced About page hero with Index hero design using dedicated video (`about.html`, `about.css`, `about.js`, `1763755271294.mp4`).
- 2025-11-21: Added rotating image slider to About hero section for multi-image highlights (`about.html`, `about.css`, `about.js`).
- 2025-11-18: Fixed testimonial carousel visibility issues and set 5s slide interval (`index.html`, `styles.css`).
- 2025-11-18: Enlarged testimonial carousel cards for more spacious layout (`styles.css`).
- 2025-11-18: Converted testimonial section into single-slide carousel with white background and reviewer imagery (`index.html`, `styles.css`).
- 2025-11-17: Adjusted About section feature image to remain top-centered within its tile (`styles.css`).
- 2025-11-17: Refined About section tile to display full image without cropping while maintaining consistent sizing (`styles.css`).
- 2025-11-17: Tuned About section tile dimensions to match image proportions without letterboxing (`styles.css`).
- 2025-11-17: Restyled About section with light theme and icon-enhanced service pills (`index.html`, `styles.css`).
- 2025-11-17: Rebuilt “Ignite Your Potential” section with narrative content, proof points, and lead magnet CTA (`index.html`, `styles.css`).
- 2025-11-17: Added hero image and converted Ignite section to light two-column layout with refreshed styling (`index.html`, `styles.css`).

## Setup Instructions
1. Open `index.html` in a modern web browser
2. No build process required - pure HTML/CSS/JS
3. Ensure internet connection for external dependencies (GSAP, Lenis, Google Fonts)

## Browser Compatibility
- Modern browsers with ES6+ support
- Canvas API support required for particle effects
- CSS Grid and Flexbox support needed
