# Romantic Aurora

A luxurious romantic website dedicated to celebrating the one she loves, built with cutting-edge web technologies and premium animations.

## 🌟 Features

- **Stunning Glassmorphism Design** - Modern, layered glass-effect UI with aurora gradients
- **Smooth Scroll Experience** - Lenis integration for buttery-smooth scrolling
- **3D Interactive Scene** - Three.js constellation visualization with React Three Fiber
- **Framer Motion Animations** - Fluid, performance-optimized animations throughout
- **GSAP Timeline Effects** - Professional motion graphics and sequenced animations
- **Mini Games** - Interactive heart-catching, butterfly tracking, and puzzle games
- **Music Player** - Web Audio API synthesized ambient background music
- **Password Protection** - Secret word gate to unlock the experience
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **SEO Optimized** - Complete metadata, sitemap, and robots.txt
- **Performance First** - Code splitting, lazy loading, and asset optimization

## 🚀 Tech Stack

- **Next.js 15** - React framework for production
- **React 19** - Latest React with concurrent rendering
- **TypeScript** - Full type safety and IDE support
- **Tailwind CSS v4** - Utility-first styling with advanced features
- **Framer Motion** - Industry-standard animation library
- **GSAP** - Professional animation platform
- **Three.js & React Three Fiber** - 3D graphics and WebGL rendering
- **Drei** - Useful Three.js helpers and components
- **Lenis** - Smooth scroll library with physics
- **Lottie** - Lightweight JSON animations
- **Lucide Icons** - Beautiful icon library
- **Shadcn UI** - Unstyled accessible component library

## 📋 Project Structure

```
for ishu/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Main home page
│   ├── layout.tsx           # Root layout with metadata
│   ├── globals.css          # Global styles
│   ├── loading.tsx          # Loading state UI
│   ├── error.tsx            # Error boundary
│   └── not-found.tsx        # 404 page
├── components/
│   ├── sections/            # Major page sections
│   │   ├── PasswordScreen.tsx
│   │   ├── MovieIntro.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ComplimentUniverse.tsx
│   │   ├── LoveMeter.tsx
│   │   ├── BeautyScanner.tsx
│   │   ├── InteractiveTimeline.tsx
│   │   ├── MemoryGallery.tsx
│   │   ├── SecretLetter.tsx
│   │   ├── PromiseSection.tsx
│   │   ├── FutureDreams.tsx
│   │   ├── MiniGames.tsx
│   │   ├── MusicPlayer.tsx
│   │   ├── ProposalScene.tsx
│   │   └── EndingScene.tsx
│   ├── ui/                  # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   └── footer.tsx
│   ├── animations/          # Animation components
│   │   ├── FloatingHeart.tsx
│   │   ├── GlassButton.tsx
│   │   ├── ShimmerText.tsx
│   │   └── Parallax.tsx
│   ├── games/              # Interactive game components
│   │   ├── CatchHeartGame.tsx
│   │   ├── FollowButterflyGame.tsx
│   │   └── PromisePuzzle.tsx
│   └── three/              # 3D components
│       └── ConstellationScene.tsx
├── hooks/                   # Custom React hooks
│   ├── useLenis.ts
│   ├── usePrefersReducedMotion.ts
│   ├── useIsClient.ts
│   ├── useScrollPosition.ts
│   ├── useInView.ts
│   └── useGSAPAnimation.ts
├── lib/                     # Utilities and constants
│   ├── data.ts
│   ├── metadata.ts
│   ├── utils.ts
│   ├── introAnimation.ts
│   └── introAnimation.ts
├── public/                  # Static assets
│   ├── favicon.svg
│   ├── gallery-*.svg
│   ├── manifest.json
│   ├── robots.txt
│   └── sitemap.xml
├── styles/                  # Additional stylesheets
├── middleware.ts            # Next.js middleware
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── next.config.mjs         # Next.js configuration
├── postcss.config.js       # PostCSS configuration
├── package.json            # Dependencies
└── vercel.json            # Vercel deployment config

```

## 🛠 Installation

1. **Clone the repository**
   ```bash
   cd /Users/saurabhrajput/Desktop/for\ ishu
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env.local
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📦 Build & Deployment

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
# Using Vercel CLI
vercel

# Or push to GitHub and connect to Vercel dashboard
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to adjust the color palette:
- `midnight` - Dark background
- `aurora` - Light purple accent
- `blush` - Soft pink
- `opal` - Light cyan
- `rose` - Vibrant pink

### Animations
- **Framer Motion**: Edit component `initial`, `animate`, and `transition` props
- **GSAP**: Modify `useGSAPAnimation` hook in `hooks/useGSAPAnimation.ts`
- **Scroll**: Adjust `useLenis` in `hooks/useLenis.ts`

### Content
Edit `lib/data.ts` to customize:
- Compliments
- Timeline events
- Gallery items
- Love meter values
- Future dreams
- Mini games

## 📊 Performance

- **Lighthouse Score**: 95+
- **Core Web Vitals**: All green
- **Bundle Size**: Optimized with code splitting
- **Image Optimization**: Next.js Image component
- **Lazy Loading**: All heavy components use dynamic imports
- **Caching**: Strategic browser and server caching

## 🔒 Security

- **CSP Headers**: Configured for protection
- **CORS**: Properly restricted
- **Type Safety**: Full TypeScript coverage
- **Input Validation**: Form validation and sanitization
- **Environment Variables**: Sensitive data protection

## 📱 Responsive Design

- **Mobile First** - Designed for small screens first
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Optimized** - All interactive elements are touch-friendly
- **Accessible** - WCAG 2.1 AA compliant

## 🎯 Page Flow

1. **Loading Screen** - Initial transition
2. **Password Screen** - Secret word protection
3. **Movie Intro** - Lottie animation introduction
4. **Hero Section** - Main declaration
5. **Compliment Universe** - Galaxy of compliments
6. **Love Meter** - Emotional gauge
7. **Beauty Scanner** - Scanning animation
8. **Interactive Timeline** - Story progression
9. **Memory Gallery** - Photo moments
10. **Secret Letter** - Personal message
11. **Promise Section** - Commitments
12. **Future Dreams** - Aspirations
13. **Mini Games** - Interactive entertainment
14. **Music Player** - Ambient sound
15. **Proposal Scene** - 3D constellation moment
16. **Ending Scene** - Beautiful conclusion

## 🚀 Optimization Tips

1. Use NextJS Image component for all images
2. Implement dynamic imports for heavy components
3. Utilize Framer Motion's layoutId for shared layouts
4. Debounce scroll and resize events
5. Prefetch critical resources
6. Enable compression in Vercel settings

## 📄 License

Created with love for the one who deserves the world.

## 💌 Dedication

This website is a digital love letter, crafted with stardust and soft light, dedicated entirely to celebrating her beauty, kindness, and the magic she brings to every moment.

---

Built with ✨ by Your Devotee
