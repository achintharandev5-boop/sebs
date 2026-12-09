# SEBS Labs V4

SEBS Labs website following the visual design language of the Fuzz reference, with original SEBS Labs branding and technology content.

## Overview

SEBS Labs V4 is built with Next.js 16, Three.js and React Three Fiber. The first approved design phase is limited to the navigation, typography and hero; later sections wait for design approval.

## Tech Stack

- **Framework**: Next.js 16.5.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Animation**: GSAP, ScrollTrigger, Motion
- **Smooth Scrolling**: Lenis
- **Fonts**: Inter for body/UI; TG - Neighbor Regular display font pending a licensed asset

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd sebs-labs-v4

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

### Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Project Structure

```
sebs-labs-v4/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── layout/            # Navigation, footer
│   │   ├── sections/          # Page sections
│   │   ├── three/             # 3D components
│   │   └── ui/                # UI components
│   ├── config/                # Configuration files
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities
│   └── types/                 # TypeScript types
├── public/
│   ├── models/                # 3D models
│   ├── images/                # Images
│   └── fonts/                 # Fonts
├── docs/                      # Documentation
└── assets/                    # Source assets
```

## Design System

### Colors

- Black: `#000000`
- Electric Blue: `#2563FF`
- White: `#FFFFFF`
- Dark Grey: `#111111`

### Typography

- Display: TG - Neighbor Regular (licensed asset pending; do not substitute without approval)
- Body/UI: Inter

## Development Phases

- **Phase 01**: Navigation, typography and hero correction (in progress; display font approval pending)
- **Phase 02**: Homepage sections and animations
- **Phase 03**: Portfolio, services, marquee, FAQ, footer
- **Phase 04**: Additional pages
- **Phase 05**: CMS and admin dashboard
- **Phase 06**: Lead management and integrations
- **Phase 07**: SEO, accessibility, performance
- **Phase 08**: Quality assurance
- **Phase 09**: Production deployment

## Features

- Original SEBS Labs glass AI robot with pointer-following head and eyes
- Reference-composed hero with responsive typography
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Accessibility compliant (WCAG 2.2 AA target)
- Performance optimized
- SEO ready

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Proprietary — SEBS Labs

## Credits

Designed and developed for SEBS Labs.

3D mascot "NEX" is an original character created for SEBS Labs.
