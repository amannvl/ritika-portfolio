# Ritika Katara Portfolio

A premium cinematic portfolio website for Ritika Katara, MBA Business Analyst with 2+ years of experience.

## Features

- 🌌 **3D Avatar Hero Section** - Interactive 3D avatar with particle universe background
- ✨ **Cinematic Scroll Animations** - Smooth scroll-triggered animations using GSAP
- 🎨 **Premium UI Design** - Glassmorphism, neon glow, and futuristic design
- 📱 **Fully Responsive** - Optimized for all devices
- ⚡ **Performance Optimized** - 60fps animations and optimized assets
- 🚀 **Static Build** - Compatible with Hostinger shared hosting

## Tech Stack

- **Frontend**: React 18 + Vite
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Animations**: Framer Motion + GSAP
- **Styling**: TailwindCSS
- **Icons**: Lucide React

## Quick Start

### Installation
```bash
make install
```

### Development Server
```bash
make dev
```

### Production Build
```bash
make build
```

### Preview Build
```bash
make preview
```

### Clean Build Files
```bash
make clean
```

## Deployment

### Hostinger Shared Hosting

1. Build the project:
```bash
make build
```

2. Upload the `dist/` folder contents to:
```
Hostinger → File Manager → public_html/
```

3. The website will be live instantly!

### Build Output Structure
```
dist/
├ index.html
├ assets/
│ ├ css/
│ ├ js/
│ └ images/
└ models/
```

## Project Structure

```
ritika-portfolio/
├ src/
│ ├ components/
│ │ ├ Hero3D.jsx          # 3D avatar hero section
│ │ ├ ParticlesBg.jsx     # Particle universe background
│ │ ├ Experience.jsx      # Experience timeline
│ │ ├ Skills.jsx          # Interactive skills grid
│ │ ├ Education.jsx       # Academic achievements
│ │ └ Contact.jsx         # Contact form and info
│ ├ App.jsx               # Main app component
│ ├ main.jsx              # React entry point
│ └ index.css             # Global styles
├ public/
│ └ models/               # 3D models directory
├ index.html              # HTML template
├ package.json            # Dependencies
├ vite.config.js          # Vite configuration
├ tailwind.config.js      # TailwindCSS configuration
├ postcss.config.js       # PostCSS configuration
├ Makefile               # Build commands
└ README.md              # This file
```

## Color Scheme

- **Primary**: #7C3AED (Purple)
- **Secondary**: #06B6D4 (Cyan)
- **Accent**: #F59E0B (Amber)
- **Background**: #020617 (Dark Blue)
- **Text**: #F8FAFC (Light Gray)

## Performance

- Lighthouse score: 90+
- Optimized 3D models
- Lazy loading assets
- Smooth 60fps animations
- Minimal bundle size

## Sections

1. **Hero** - 3D avatar with particle universe
2. **Experience** - Animated timeline of professional journey
3. **Skills** - Interactive skill categories with proficiency levels
4. **Education** - Academic achievements and project showcase
5. **Contact** - Contact form and professional information

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is proprietary and belongs to Ritika Katara.

---

**Built with ❤️ for Ritika Katara**
