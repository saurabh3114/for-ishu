# Quick Reference

## Running the Project

```bash
# Install dependencies
npm install

# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## File Locations Quick Guide

| Purpose | Location |
|---------|----------|
| Main page | `app/page.tsx` |
| Layout & metadata | `app/layout.tsx` |
| Global styles | `app/globals.css` |
| All sections | `components/sections/` |
| Buttons, cards, badges | `components/ui/` |
| Games | `components/games/` |
| 3D scene | `components/three/` |
| Animations | `components/animations/` |
| Hooks | `hooks/` |
| Data & content | `lib/data.ts` |
| Utilities | `lib/utils.ts` |
| Types | `lib/types.ts` |

## Password & Hints

**Password**: `aurora`
**Hint shown on screen**: "It feels like the gentle glow above her name."

## Customization Checklist

- [ ] Edit `lib/data.ts` for compliments and timeline
- [ ] Change gallery images in `/public`
- [ ] Modify colors in `tailwind.config.ts`
- [ ] Update metadata in `lib/metadata.ts`
- [ ] Customize hero section text in `HeroSection.tsx`
- [ ] Adjust animation speeds (search for `duration` in components)
- [ ] Personalize the secret letter in `SecretLetter.tsx`

## Key Component Props

### Button
```tsx
<Button variant="primary" as="a" href="#section">
  Click me
</Button>
```

### Card
```tsx
<Card className="custom-class">
  Content
</Card>
```

### Badge
```tsx
<Badge>Label</Badge>
```

## Animation Patterns

### Fade In on View
```tsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

### Slide Up
```tsx
<motion.div
  initial={{ y: 20, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

## Debugging

### Enable Debug Mode
```tsx
// Add to page component
useEffect(() => {
  window.__DEBUG__ = true;
}, []);
```

### Check Browser Console
- Verify smooth scroll is initialized
- Check 3D scene console errors
- Monitor animation performance

### Performance Profiling
```bash
# In Chrome DevTools
1. Open Performance tab
2. Record interaction
3. Stop and analyze timeline
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| 3D scene blank | Check WebGL support, verify Three.js loaded |
| Animations not smooth | Check `prefers-reduced-motion`, disable in DevTools |
| Password not working | Check case-sensitivity, sessionStorage in DevTools |
| Slow loading | Check network tab for large assets, enable gzip |
| Scroll janky | Verify Lenis is initialized, check scroll listener conflicts |

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari 14+

## Testing Checklist

- [ ] Test password screen
- [ ] Verify all animations on desktop
- [ ] Test on mobile device
- [ ] Check tablet responsiveness
- [ ] Test 3D scene in different browsers
- [ ] Verify game interactions work
- [ ] Test audio context initialization
- [ ] Check smooth scroll on slow network
- [ ] Verify keyboard navigation
- [ ] Test with screen reader

## Useful Commands

```bash
# Format code
npm run lint --fix

# Check bundle size
npm run build -- --analyze

# Test production build locally
npm run build && npm start

# Generate new types
npm run type-check
```

## Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://romantic-aurora.vercel.app
```

## Deploy with One Command

```bash
# Using Vercel CLI
vercel --prod

# Or git push to deploy automatically
git push origin main
```

## Support Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Framer Motion](https://www.framer.com/motion)
- [GSAP](https://gsap.com)
- [Three.js](https://threejs.org)
- [Tailwind CSS](https://tailwindcss.com)

---

**Built with 💖 for the one who deserves the world**
