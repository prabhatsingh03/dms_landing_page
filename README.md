# DOCOMO Landing Page

A premium, high-impact landing page for the **Document Control, Management and Optimization (DOCOMO) System**. Built with cutting-edge web technologies to deliver a sophisticated recruitment dashboard aesthetic with glassmorphism, dynamic shaders, and fluid animations.

## 🚀 Overview

This project showcases a modern, high-performance landing page designed to impress. It features a custom WebGL "Neutrino" particle effect background, advanced CSS glassmorphism, and a robust design system tailored for a professional yet "crazy" aesthetic.

## ✨ Key Features

- **Dynamic Neutrino Effect**: A custom WebGL2 shader background with optimized particle raymarching.
- **Glassmorphic UI**: Sophisticated use of backdrop filters and semi-transparent layers for a premium feel.
- **Optimized Performance**: 
  - Shader iterations optimized for high-refresh-rate displays.
  - Capped DPR rendering for GPU efficiency.
  - Reduced layout shifts and optimized CSS filters.
- **Responsive Design**: Fully adaptive layout using Tailwind CSS v4.
- **Smooth Orchestration**: Fluid entrance animations and micro-interactions powered by Framer Motion.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Graphics**: WebGL2 (Custom Shaders)

## 🏁 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/docomo-landing.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📈 Performance Optimization Notes

This project has been specifically tuned for performance:
- The background shader's raymarching loop was optimized from 200 to 80 iterations to ensure smooth 60+ FPS on most hardware.
- Full-screen SVG noise filters were simplified to reduce paint times.
- Backdrop blur effects are used strategically to maintain visual fidelity without blocking the main thread.
