# 🏨 Luxe Haven - Luxury Hotel Website

A stunning, fully-responsive luxury hotel website built with React, Tailwind CSS, and Framer Motion. Features a long-scroll landing page, booking system, room galleries, and more.

## ✨ Features

### 🎨 Design
- **Luxury Beige + Dark Theme** with dark mode toggle
- **Glassmorphism effects** on booking cards and widgets
- **Smooth animations** with Framer Motion
- **Parallax scrolling** sections
- **Elegant typography** (Playfair Display + Inter)
- **Fully responsive** mobile-first design

### 📄 Pages
1. **Home** - Long scroll landing page with 10 sections
2. **About** - Company story with animated counters
3. **Rooms** - Filterable room grid (by type, price, capacity)
4. **Room Details** - Image gallery slider with amenities
5. **Booking** - Complete booking form with validation
6. **Gallery** - Masonry grid with lightbox modal
7. **Services** - Wedding events, conferences, dining, spa
8. **Contact** - Contact form with Google Maps embed
9. **404** - Styled error page

### 🏠 Landing Page Sections
1. Hero with background image
2. About preview
3. Featured rooms (4 cards)
4. Amenities grid (6 items)
5. Experience section (4 services)
6. Testimonials slider
7. Gallery preview
8. Booking widget
9. Newsletter subscription
10. Footer

### 🎯 Advanced Features
- ✅ Sticky navbar with scroll background change
- ✅ Scroll progress indicator
- ✅ Animated counters (guests served, awards, etc.)
- ✅ Smooth page transitions
- ✅ Booking context for state management
- ✅ Mobile hamburger menu
- ✅ Dark/light mode toggle
- ✅ Back-to-top floating button
- ✅ Form validation
- ✅ Success modals
- ✅ Hover effects and animations
- ✅ All buttons functional with proper navigation

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Navigate to project directory:**
   ```bash
   cd luxury-hotel-website
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The app will run at `http://localhost:5173`

5. **Build for production:**
   ```bash
   npm run build
   ```

6. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
luxury-hotel-website/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky navbar with dark mode
│   │   ├── HeroSection.jsx         # Full-screen hero
│   │   ├── AboutPreview.jsx        # About section preview
│   │   ├── RoomsPreview.jsx        # Featured rooms
│   │   ├── AmenitiesSection.jsx    # Amenities grid
│   │   ├── ExperienceSection.jsx   # Services preview
│   │   ├── Testimonials.jsx        # Animated testimonial slider
│   │   ├── GalleryPreview.jsx      # Gallery preview grid
│   │   ├── BookingWidget.jsx       # Booking form widget
│   │   ├── Newsletter.jsx          # Newsletter subscription
│   │   ├── Footer.jsx              # Footer with links
│   │   ├── BackToTop.jsx           # Floating back-to-top button
│   │   └── ScrollProgress.jsx      # Scroll progress bar
│   ├── pages/
│   │   ├── Home.jsx                # Landing page
│   │   ├── About.jsx               # About page
│   │   ├── Rooms.jsx               # Rooms listing with filters
│   │   ├── RoomDetails.jsx         # Individual room details
│   │   ├── Booking.jsx             # Booking form page
│   │   ├── Gallery.jsx             # Full gallery with lightbox
│   │   ├── Contact.jsx             # Contact form + map
│   │   ├── Services.jsx            # Services page
│   │   └── NotFound.jsx            # 404 page
│   ├── context/
│   │   └── BookingContext.jsx      # Booking state management
│   ├── data/
│   │   └── roomsData.js            # Room data, testimonials, gallery
│   ├── hooks/
│   │   └── useInView.js            # Intersection observer hook
│   ├── App.jsx                     # Main app with routing
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles + Tailwind
├── public/
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 🎨 Color Palette

```css
Luxury Beige: #F5F1E8
Gold: #D4AF37
Dark: #1A1A1A
Dark Gray: #2D2D2D
```

## 📦 Dependencies

- **React** - UI library
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## 🎯 Key Features Explained

### Booking System
- Context API for state management
- Pre-filled data when clicking "Book Now" on rooms
- Form validation
- Price calculation based on nights
- Success confirmation modal

### Room Filtering
- Filter by type (Standard, Suite, Villa, Penthouse)
- Filter by max price (slider)
- Filter by minimum capacity
- Real-time filtering

### Animations
- Fade-in on scroll (Intersection Observer)
- Smooth page transitions
- Hover scale effects
- Animated counters
- Testimonial slider with auto-play

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile
- Responsive grids
- Touch-friendly interactions

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- All images are from Unsplash (free to use)
- Forms simulate submission (no backend)
- Google Maps embed uses example location
- All links and buttons are functional
- No console errors
- SEO-friendly structure

## 🎓 Learning Resources

This project demonstrates:
- React hooks (useState, useEffect, useContext)
- React Router for navigation
- Context API for state management
- Tailwind CSS utility classes
- Framer Motion animations
- Responsive design patterns
- Form validation
- Component composition

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

---

**Built with ❤️ using React + Tailwind CSS + Framer Motion**
