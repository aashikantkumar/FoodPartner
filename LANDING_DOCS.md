# Food Partner Management Platform - Project Structure

## Overview

A modern React TypeScript application for managing food delivery partners with a beautiful 3D animated landing page.

## Project Structure

```
├── components/
│   ├── 3d/                     # 3D React Three Fiber components
│   │   ├── MotherCharacter.tsx # 3D animated mother character
│   │   ├── FloatingFoodItems.tsx # Floating food animations
│   │   └── index.ts           # 3D components exports
│   ├── animation/             # Framer Motion animation components
│   │   ├── AnimatedSection.tsx # Reusable animated section wrapper
│   │   ├── TestimonialCarousel.tsx # Testimonial carousel with animations
│   │   └── index.ts           # Animation components exports
│   ├── landing/               # Landing page sections
│   │   ├── HeroSection.tsx    # 3D hero section
│   │   ├── HeroSectionSimple.tsx # Simple hero section (no 3D)
│   │   ├── BenefitsSection.tsx # Benefits with 3D background
│   │   ├── BenefitsSectionSimple.tsx # Simple benefits section
│   │   ├── HowItWorksSection.tsx # How it works with 3D
│   │   ├── HowItWorksSectionSimple.tsx # Simple how it works
│   │   ├── TestimonialsSection.tsx # Testimonials section
│   │   ├── CTASection.tsx     # Call-to-action with 3D
│   │   ├── CTASectionSimple.tsx # Simple call-to-action
│   │   └── index.ts           # Landing sections exports
│   ├── ui/                    # shadcn/ui components
│   ├── AuthForm.tsx           # Authentication form
│   ├── Dashboard.tsx          # Main dashboard component
│   ├── HomeChefLanding.tsx    # Full 3D landing page
│   └── HomeChefLandingSimple.tsx # Simple landing page (recommended)
├── lib/
│   └── utils.ts               # Utility functions (cn, etc.)
├── styles/
│   └── globals.css            # Global styles with Tailwind
└── App.tsx                    # Main app component with routing
```

## Features

### Landing Page

- **3D Animated Characters**: Interactive 3D mother character with cooking animations
- **Floating Food Items**: Animated 3D food elements in the background
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Responsive Design**: Mobile-first responsive layout
- **Modern UI**: Gradient backgrounds, glassmorphism effects, and smooth transitions

### Components Architecture

- **Modular Design**: Reusable components separated by concern
- **Two Versions**: Both 3D and simple versions for compatibility
- **TypeScript**: Full type safety throughout the application
- **Props Interface**: Well-defined interfaces for component customization

## Usage

### Basic Landing Page (Recommended)

```tsx
import { HomeChefLandingSimple } from './components/HomeChefLandingSimple';

<HomeChefLandingSimple
  onLogin={() => console.log('Login clicked')}
  onRegister={() => console.log('Register clicked')}
/>;
```

### Full 3D Landing Page

```tsx
import { HomeChefLanding } from './components/HomeChefLanding';

<HomeChefLanding
  onLogin={() => console.log('Login clicked')}
  onRegister={() => console.log('Register clicked')}
/>;
```

### Individual Sections

```tsx
import { HeroSectionSimple, BenefitsSectionSimple } from './components/landing';

// Use individual sections
<HeroSectionSimple onLogin={handleLogin} onRegister={handleRegister} />
<BenefitsSectionSimple benefits={customBenefits} />
```

## Customization

### Benefits Section

```tsx
const customBenefits = [
  {
    icon: '🍳',
    title: 'Custom Title',
    description: 'Custom description',
  },
  // ... more benefits
];

<BenefitsSectionSimple benefits={customBenefits} />;
```

### Testimonials

```tsx
const customTestimonials = [
  {
    text: 'Custom testimonial text',
    author: 'Author Name, Location',
  },
  // ... more testimonials
];

<TestimonialsSection testimonials={customTestimonials} />;
```

## Dependencies

### Core

- React 18
- TypeScript
- Vite
- Tailwind CSS

### 3D & Animations

- @react-three/fiber
- @react-three/drei
- three.js
- framer-motion

### UI Components

- shadcn/ui
- Radix UI primitives
- Lucide React icons

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Notes

- Use `HomeChefLandingSimple` for better compatibility and performance
- 3D components require WebGL support
- All components are fully responsive and accessible
- Color scheme can be customized in `tailwind.config.ts`
