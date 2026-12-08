# GreenPulse — Environmental Awareness & Sustainability Platform

**Understand the planet. Discover the problems. Take action. Create change.**

GreenPulse is an interactive environmental education and sustainability platform built with React, TypeScript, Vite, Tailwind CSS, and Recharts.

## Features
- **Home (`/`):** Interactive Planetary Pulse explorer, verified environmental statistics, featured topics, quick-access tools, and daily sustainability challenge.
- **Explore (`/explore`):** Six comprehensive educational deep-dives:
  1. Climate Change & Global Warming (interactive greenhouse effect, NASA temperature chart, myth vs. fact)
  2. Plastic Pollution & Ocean Conservation (lifecycle & decomposition timeline)
  3. Waste Segregation & Recycling (Indian SWM Rules 2016: Wet, Dry, Domestic Hazardous, E-Waste)
  4. Water Conservation (interactive household water usage estimator & rainwater harvesting)
  5. Biodiversity & Wildlife Conservation (species spotlight & Chilika Lake restoration)
  6. Sustainable Living (alternatives explorer & personal checklist)
- **Interactive Tools (`/tools`):**
  - **Carbon Footprint Calculator:** Transparent India/Global emission factors with Recharts breakdown.
  - **Waste Segregation Game:** Drag-and-drop & click-to-sort Indian household waste with immediate explanations.
  - **Sustainability Challenge Tracker:** Daily, weekly, and 30-day habits persisted in `localStorage`.
  - **Environmental Impact Explorer:** Verified datasets from NASA, Our World in Data, OECD, and MNRE India.
  - **Environmental Knowledge Quiz:** Topic-filtered, difficulty-graded quiz with explanations.
- **Learn, Take Action, Resources & About:** Structured learning paths, practical guides, verified Indian & international references, and Youth Red Cross connection.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck
npx tsc --noEmit

# Production build
npm run build
```

## Deployment
The production output is generated in `dist/` and can be deployed to any static hosting provider (Vercel, Netlify, Cloudflare Pages, or GitHub Pages).
