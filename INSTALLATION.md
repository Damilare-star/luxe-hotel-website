# 🚀 Quick Installation Guide

## Step 1: Install Dependencies

```bash
cd luxury-hotel-website
npm install --legacy-peer-deps
```

This will install:
- React & React DOM
- React Router DOM (routing)
- Tailwind CSS (styling)
- Framer Motion (animations)
- Lucide React (icons)
- Vite (build tool)

## Step 2: Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:5173**

## Step 3: Explore the Website

Navigate through:
- **Home** - Long scroll landing page
- **About** - Company information
- **Rooms** - Browse and filter rooms
- **Room Details** - Click any room to see details
- **Booking** - Complete booking form
- **Gallery** - Image gallery with lightbox
- **Services** - Available services
- **Contact** - Contact form with map

## Features to Test

✅ **Dark Mode Toggle** - Click moon/sun icon in navbar
✅ **Booking Flow** - Click "Book Now" on any room
✅ **Filters** - Use filters on Rooms page
✅ **Mobile Menu** - Resize browser to see hamburger menu
✅ **Scroll Progress** - Watch the gold bar at top
✅ **Back to Top** - Scroll down to see floating button
✅ **Animations** - Scroll to see fade-in effects
✅ **Form Validation** - Try submitting empty forms

## Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Clear cache:**
```bash
npm run dev -- --force
```

## Browser Requirements

- Modern browser with ES6+ support
- JavaScript enabled
- Recommended: Chrome, Firefox, Safari, Edge (latest versions)

---

**Enjoy exploring Luxe Haven! 🏨✨**
