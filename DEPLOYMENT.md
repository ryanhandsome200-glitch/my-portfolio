# 🚀 Deployment Guide

This guide will help you deploy the Ryan Barroga Portfolio to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] Update personal information in `index.html`
- [ ] Replace placeholder URLs with your actual domain
- [ ] Update social media links and contact information
- [ ] Test locally using `npm run dev`
- [ ] Validate HTML using `npm run validate`
- [ ] Format code using `npm run format`

## 🎯 Vercel Deployment (Recommended)

### Method 1: GitHub Integration (Automatic)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/ryan-barroga-portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a static site
   - Click "Deploy"

3. **Configure Domain**
   - Go to Project Settings → Domains
   - Add your custom domain (optional)
   - Update URLs in `index.html`, `sitemap.xml`, and `robots.txt`

### Method 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Production Deploy**
   ```bash
   vercel --prod
   ```

## 🌐 Alternative Deployment Options

### Netlify

1. **Drag & Drop**
   - Go to [netlify.com](https://netlify.com)
   - Drag your project folder to the deploy area
   - Site will be live instantly

2. **Git Integration**
   - Connect your GitHub repository
   - Set build command: `npm run build` (optional)
   - Set publish directory: `./`

### GitHub Pages

1. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to Pages section
   - Select source: Deploy from a branch
   - Choose `main` branch and `/ (root)`

2. **Custom Domain (Optional)**
   - Add `CNAME` file with your domain
   - Configure DNS settings

### Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Deploy**
   ```bash
   firebase deploy
   ```

## 🔧 Post-Deployment Configuration

### Update URLs
After deployment, update these files with your actual domain:

1. **index.html**
   ```html
   <meta property="og:url" content="https://your-actual-domain.com">
   <link rel="canonical" href="https://your-actual-domain.com">
   ```

2. **sitemap.xml**
   ```xml
   <loc>https://your-actual-domain.com/</loc>
   ```

3. **robots.txt**
   ```
   Sitemap: https://your-actual-domain.com/sitemap.xml
   ```

### Environment Variables (if needed)
For Vercel, you can set environment variables in the dashboard:
- Go to Project Settings → Environment Variables
- Add any required variables

### Analytics Setup
Add Google Analytics or other tracking:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 🔒 Security Headers

The `vercel.json` file includes security headers:
- Content Security Policy (CSP)
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection
- Referrer-Policy

## 📊 Performance Optimization

### Automatic Optimizations
- Vercel automatically optimizes images
- Gzip compression is enabled
- CDN distribution worldwide
- HTTP/2 support

### Manual Optimizations
- Minify CSS/JS for production
- Optimize images before upload
- Use WebP format for images
- Enable service worker for caching

## 🚨 Troubleshooting

### Common Issues

**Build Fails**
- Check if all files are committed
- Ensure `package.json` is properly configured
- Verify no syntax errors in HTML/CSS/JS

**404 Errors**
- Check file paths are correct
- Ensure case sensitivity in file names
- Verify all assets are included

**Slow Loading**
- Optimize images
- Check external resource loading
- Enable caching headers

**Mobile Issues**
- Test responsive design
- Check viewport meta tag
- Verify touch interactions

## 📱 Testing Checklist

Before going live, test:
- [ ] All navigation links work
- [ ] Contact form submission
- [ ] Responsive design on mobile
- [ ] Loading animations
- [ ] Cross-browser compatibility
- [ ] Performance (Lighthouse score)
- [ ] SEO meta tags
- [ ] Social media sharing

## 🎉 Going Live

1. **Final Testing**
   - Test all functionality
   - Check on multiple devices
   - Verify all links and forms

2. **SEO Setup**
   - Submit sitemap to Google Search Console
   - Verify structured data with Google's tool
   - Check social media previews

3. **Monitoring**
   - Set up analytics
   - Monitor performance
   - Check for broken links

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review platform-specific documentation
3. Contact hosting platform support
4. Create an issue in the GitHub repository

---

🎯 **Pro Tip**: Always test your deployment on a staging environment before pushing to production!

