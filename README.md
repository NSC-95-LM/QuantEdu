# QuantEdu — Modern EdTech Web Application

QuantEdu is a responsive, multi-page EdTech web application built with React, Vite, Tailwind CSS, and Lucide React. Inspired by high-converting Indian online learning platforms, it features a clean academic aesthetic, structured course discovery, offline center locators, and interactive batch previews.

## Key Features

- **5-Page Architecture:**
  - **Home:** Split hero with auto-rotating batch/scholarship carousel, floating 4-column feature strip, filterable course categories, offline VidyaKendras showcase, animated trust metrics, toppers & rankers carousel, free study resources hub, student testimonials, and mobile app promo banner.
  - **About:** Mission, core values, impact metrics, and academic/engineering leadership.
  - **Courses:** Full filterable catalog across Competitive Exams, School Boards, and Govt & Tech tracks, plus offline centers and study resources.
  - **Careers:** Open roles across Academics, Engineering, and Operations with interactive application state.
  - **Contact Us:** Student helpline, email support, headquarters details, and an inquiry form.
- **Interactive UI:**
  - Sticky navigation header with **Explore Courses** mega-menu, search bar, and mobile drawer.
  - **Course Detail Modal** displaying batch pricing, start dates, duration, medium, and syllabus highlights.
  - **Legal & Compliance Pages** accessible from the footer (Privacy Policy, Terms & Conditions, Disclaimer, Copyright, Refund & Cancellation Policy, Grievance Redressal).

## Tech Stack

- **Frontend:** React 19, Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Typography:** Plus Jakarta Sans & Inter

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment (Vercel)

This project is ready for zero-config deployment on Vercel:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
