# StreamFlix - Netflix-Style Streaming Web App

## Project Overview
A modern streaming web app with a cinematic landing experience featuring:
- Billboard hero with background media + CTA
- Horizontal content carousels ("Trending", "Popular", etc.)
- Hover microinteractions (card scale, quick actions, preview)
- Title detail modal (expand without leaving page)
- Search + filters
- Watchlist ("My List")
- Responsive + accessible + fast

## Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State**: Zustand
- **UI Primitives**: Radix UI

## Design System

### Colors (Dark Cinematic Theme)
- `--bg-primary`: #141414 (near-black)
- `--bg-secondary`: #1f1f1f
- `--bg-elevated`: #2a2a2a
- `--text-primary`: #ffffff
- `--text-secondary`: #b3b3b3
- `--accent`: #e50914 (brand red)

### Typography
- Font: Inter (primary), system-ui fallback
- Headings: Bold, high contrast
- Body: Regular weight, good readability

## Component Architecture

### Core Components
- `Billboard` - Hero section with video/image background
- `CarouselRow` - Horizontal scrolling content row
- `TitleCard` - Individual content card with hover effects
- `TitleModal` - Detail overlay for content
- `FAQAccordion` - Expandable Q&A sections
- `Navigation` - Sticky header with blur effect

### Animation Guidelines
- Use Framer Motion for all animations
- Support `prefers-reduced-motion`
- Card hover: scale 1.05-1.1, elevated shadow
- Modal: fade backdrop + slide up + scale in
- Carousel: smooth scroll with snap

## Accessibility Requirements
- Full keyboard navigation
- Focus rings visible
- Modal: trap focus, ESC closes, ARIA labels
- Carousels: arrow key navigation
- Contrast AA minimum
- Reduced motion support
