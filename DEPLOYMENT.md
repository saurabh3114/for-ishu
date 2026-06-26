# Deployment Guide

## Quick Start - Vercel (Recommended)

### Option 1: Git Push
1. Initialize git repository
   ```bash
   cd /Users/saurabhrajput/Desktop/for\ ishu
   git init
   git add .
   git commit -m "Initial commit: Romantic Aurora website"
   ```

2. Push to GitHub
   ```bash
   git remote add origin https://github.com/yourusername/romantic-aurora.git
   git branch -M main
   git push -u origin main
   ```

3. Connect to Vercel
   - Visit https://vercel.com/new
   - Import your GitHub repository
   - Deploy with default Next.js settings

### Option 2: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```

## Environment Variables

Create `.env.local` with:
```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Performance Optimization

### Before Deployment
```bash
npm run build
npm run lint
```

### Vercel Configuration
The `vercel.json` file includes:
- Security headers (CSP, X-Frame-Options, etc.)
- Rewrites for sitemap.xml
- CORS configuration
- Cache policies

## Domain Configuration

1. **In Vercel Dashboard**
   - Project Settings → Domains
   - Add custom domain

2. **Update DNS Records** (at your domain registrar)
   ```
   Type: CNAME
   Name: (subdomain or @)
   Value: (vercel-cname).vercel.app
   TTL: 3600
   ```

3. **Wait for SSL** (automatic)
   - Usually takes 5-15 minutes

## Post-Deployment Checklist

- [ ] Test password functionality
- [ ] Verify all animations on mobile
- [ ] Check 3D scene performance
- [ ] Test games on various devices
- [ ] Verify audio API works
- [ ] Check Lighthouse score
- [ ] Test with slow 3G network
- [ ] Verify metadata in browser dev tools
- [ ] Check sitemap.xml is accessible
- [ ] Test robots.txt blocking

## Monitoring

1. **Vercel Analytics**
   - Real User Monitoring enabled by default
   - Web Vitals tracking
   - Edge Function performance

2. **Error Tracking**
   - Built-in error logs in Vercel dashboard
   - Set up integrations (Sentry, etc.)

## Database/Backend (If Needed)

For features like storing messages or guest book:

### Option 1: Supabase (PostgreSQL)
```bash
npm install @supabase/supabase-js
```

### Option 2: Vercel KV (Redis)
```bash
npm install @vercel/kv
```

### Option 3: Firestore
```bash
npm install firebase
```

## CDN & Caching

### Static Assets
- All images in `/public` are cached at edge
- Versioning strategy: Next.js handles automatically

### API Routes
```javascript
// Set cache headers in API routes
res.setHeader('Cache-Control', 'public, max-age=3600');
```

## Scaling

For millions of requests:
1. **Edge Functions** - Vercel Edge Runtime
2. **Database** - Upgrade to production Supabase
3. **Images** - Optimize with Next.js Image
4. **Monitoring** - Sentry or DataDog integration

## Troubleshooting

### Build Fails
```bash
# Clear cache
vercel env pull .env.local
vercel rebuild
```

### 3D Scene Not Loading
- Check WebGL compatibility
- Verify Three.js imports
- Check browser console for errors

### Smooth Scroll Issues
- Verify Lenis is initialized
- Check for conflicting scroll libraries
- Test on different browsers

### Audio Not Playing
- Check browser autoplay policies
- Verify AudioContext is initialized
- Test with user gesture requirement

## Rollback

```bash
# Revert to previous deployment
vercel rollback

# Or redeploy specific commit
vercel deploy --prod --git <commit-sha>
```

## Analytics & SEO

### Google Search Console
1. Add property at https://search.google.com/search-console
2. Verify ownership
3. Submit sitemap.xml
4. Monitor indexing

### Meta Tags Verification
```bash
curl -s https://your-domain.com | grep -E '<meta|<title|og:'
```

### Performance Monitoring
1. PageSpeed Insights
2. Web.dev
3. Vercel Analytics Dashboard

## Backup Strategy

```bash
# Regular backup to GitHub
git push origin main

# Export database backups weekly
# Store in secure location
```

---

For detailed Next.js deployment docs, see: https://nextjs.org/docs/deployment
