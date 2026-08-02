# Dua Restaurant Maripur (دعا ریسٹورینٹ)

A premium, production-ready restaurant website built for **Dua Restaurant Maripur**, located on Mauripur Road, Hingorabad Lyari, Karachi, Pakistan.

## Tech Stack

- **React** 18 + **TypeScript**
- **Tailwind CSS** 3 (custom design system)
- **Framer Motion** 11 (cinematic animations)
- **Vite** 5 (build tooling)

## Features

- Cinematic hero with floating info cards & parallax
- Interactive menu with category filtering, search & animated transitions
- Fullscreen image gallery with lightbox & keyboard navigation
- Google Reviews section with animated rating visualization
- Embedded Google Maps location card
- WhatsApp-based contact flow (no fake reservation system)
- Floating action buttons (WhatsApp, Call, Directions)
- Fully responsive (320px → 1440px+)
- SEO optimized (meta tags, Open Graph, LocalBusiness schema)
- Accessible (keyboard navigation, focus states, reduced-motion support)
- Smooth 60fps scroll-reveal animations throughout

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── ScrollReveal.tsx    # Scroll-reveal & stagger wrappers
│   │   └── SmartImage.tsx      # Lazy-loaded image with shimmer fallback
│   ├── Navbar.tsx              # Sticky nav with scroll-spy & mobile menu
│   ├── Hero.tsx                # Cinematic hero with floating cards & parallax
│   ├── QuickInfo.tsx           # Animated info strip (rating, hours, location)
│   ├── About.tsx               # Restaurant intro with parallax images
│   ├── Menu.tsx                # Interactive menu with filter tabs & search
│   ├── PopularDishes.tsx       # Featured dishes (Dumba Karahi, Mutton Rosh)
│   ├── Gallery.tsx             # Masonry gallery with lightbox
│   ├── Experience.tsx          # "What to Expect" animated cards
│   ├── Reviews.tsx             # Google rating visualization + CTA
│   ├── Location.tsx            # Map embed + address/hours card
│   ├── Contact.tsx             # WhatsApp contact form
│   ├── FloatingActions.tsx     # Floating WhatsApp/Call/Directions buttons
│   └── Footer.tsx              # Premium footer with nav & contact
├── data/
│   └── menuData.ts            # Menu categories & items
├── hooks/
│   └── useScrollSpy.ts        # Active section tracking
├── App.tsx
├── main.tsx
└── index.css                  # Global styles & Tailwind layers
```

## Notes

- Prices are marked as "available on request" until verified menu data is provided.
- Phone number placeholder (`+92 000 000 0000`) should be replaced with the real restaurant number.
- Full weekly opening hours can be added once verified.
- Social links can be added once official profiles are available.

## License

© 2026 Dua Restaurant Maripur. All rights reserved.
