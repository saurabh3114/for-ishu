# Performance & Optimization Guide

## Lighthouse Targets

- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## Core Web Vitals

### Largest Contentful Paint (LCP)
**Target**: < 2.5 seconds

Optimization strategies:
- 3D scene loads with `lazy` flag
- Hero section uses fixed-position background
- Critical CSS inlined in layout
- Image optimization with Next.js Image

### First Input Delay (FID)
**Target**: < 100ms

- Minimize JavaScript execution
- Use web workers for heavy computations
- Debounce scroll and resize events
- Lazy load non-critical features

### Cumulative Layout Shift (CLS)
**Target**: < 0.1

- Reserve space for animations
- Avoid inserting dynamic content above the fold
- Use `will-change` CSS property strategically
- Load fonts with `font-display: swap`

## Code Splitting & Lazy Loading

### Dynamic Components
```tsx
import dynamic from "next/dynamic";

const BeautyScanner = dynamic(
  () => import("@/components/sections/BeautyScanner"),
  { loading: () => <div>Loading...</div> }
);
```

### Route-Based Splitting
Next.js automatically splits code per route with app directory.

## Image Optimization

### Best Practices
1. Always use Next.js Image component
2. Specify width and height
3. Use appropriate formats (WebP, AVIF)
4. Implement responsive images with `srcSet`

### Example
```tsx
import Image from "next/image";

<Image
  src="/gallery-1.svg"
  alt="Gallery item"
  width={800}
  height={600}
  priority={false}
  loading="lazy"
/>
```

## Bundle Analysis

```bash
# Generate bundle report
ANALYZE=true npm run build

# View size-map
npm install --save-dev @next/bundle-analyzer
```

## Caching Strategy

### Browser Cache
```javascript
// In middleware or API routes
res.setHeader(
  "Cache-Control",
  "public, max-age=31536000, immutable"
);
```

### ISR (Incremental Static Regeneration)
```tsx
export const revalidate = 3600; // Revalidate every hour
```

## Font Optimization

### Variable Fonts
```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2-variations");
  font-display: swap;
}
```

### Font Loading Strategy
- Critical fonts: Preload
- Icon fonts: Async load
- Variable fonts: Replace multiple files

## Third-Party Scripts

### Google Fonts
```tsx
import { Inter, Cormorant_Garamond } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"]
});
```

## Monitoring Performance

### Web Vitals Reporting
```tsx
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals";

export function reportWebVitals(metric: any) {
  console.log(metric);
  // Send to analytics service
}
```

### Real User Monitoring
- Vercel Analytics (built-in)
- Google Analytics 4
- Custom event tracking

## SEO Optimization

### Meta Tags
- Dynamic metadata in `layout.tsx`
- Open Graph tags for social sharing
- Twitter Card support
- Structured data (JSON-LD)

### Sitemap & Robots
- `sitemap.xml` in public folder
- `robots.txt` for crawler directives
- XML sitemap with priorities

### Performance SEO
- Faster sites rank better
- Mobile-first indexing
- Core Web Vitals impact ranking

## Accessibility

### ARIA Labels
```tsx
<button aria-label="Play animation" aria-pressed={playing}>
  {playing ? <Pause /> : <Play />}
</button>
```

### Keyboard Navigation
- All interactive elements focusable
- Logical tab order
- Skip links implemented

### Screen Reader Support
- Semantic HTML
- Descriptive labels
- ARIA regions for landmarks

### Motion Preferences
```tsx
const prefersReducedMotion = useMediaQuery(
  "(prefers-reduced-motion: reduce)"
);

// Use in animations
{!prefersReducedMotion && <AnimatedComponent />}
```

## Mobile Optimization

### Responsive Design
- Mobile-first CSS
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch targets: 48px minimum

### Performance on 3G
- Optimize for slow networks
- Smaller images for mobile
- Defer non-critical JavaScript

### App Performance
- Installable PWA
- Offline support with Service Workers
- Native app-like experience

## Build Optimization

### Next.js Config
```javascript
// next.config.mjs
export default {
  swcMinify: true,
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false
};
```

### Compression
- Brotli compression enabled (Vercel default)
- GZIP as fallback
- HTTP/2 Server Push

## Monitoring Tools

### Free Tools
- Lighthouse (Chrome DevTools)
- Google PageSpeed Insights
- web.dev
- GTmetrix

### Paid Services
- Sentry (Error tracking)
- DataDog (APM)
- New Relic (Performance monitoring)

## Continuous Improvement

1. **Monthly Audits**
   - Run Lighthouse
   - Check Core Web Vitals
   - Test on real devices

2. **Performance Budget**
   - Set limits on bundle size
   - Monitor JavaScript execution
   - Track performance regressions

3. **User Feedback**
   - Collect Real User Metrics
   - A/B test animations
   - Monitor scroll behavior

---

For more details, see:
- [Next.js Performance](https://nextjs.org/docs/advanced-features/performance-optimization)
- [Web Vitals Guide](https://web.dev/vitals/)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
