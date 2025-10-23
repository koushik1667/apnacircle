# 🚀 Deployment Guide - ApnaCircle

This guide will help you deploy ApnaCircle to production.

## Deployment Platforms

### Recommended: Vercel (Easiest)
- Free tier available
- Automatic deployments from Git
- Built-in Next.js optimizations
- Global CDN
- Zero configuration needed

### Alternative Options
- **Netlify**: Similar to Vercel
- **Railway**: Includes database hosting
- **DigitalOcean App Platform**: More control
- **AWS/GCP/Azure**: For enterprise

---

## 📦 Deploy to Vercel (Step-by-Step)

### Prerequisites
- GitHub account
- Vercel account (free)
- Production database (Neon, Supabase, etc.)

### Step 1: Prepare Your Code

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/apnacircle.git
   git push -u origin main
   ```

2. **Verify .gitignore**
   Make sure these are NOT pushed:
   - `.env.local`
   - `node_modules/`
   - `.next/`

### Step 2: Setup Production Database

**Option A: Neon (Recommended)**
1. Go to https://neon.tech
2. Create new project: "apnacircle-prod"
3. Copy connection string
4. Keep it handy for Vercel

**Option B: Supabase**
1. Go to https://supabase.com
2. Create new project
3. Get connection string from Settings → Database

### Step 3: Deploy to Vercel

1. **Sign in to Vercel**
   - Go to https://vercel.com
   - Sign up/login with GitHub

2. **Import Project**
   - Click "Add New Project"
   - Select your repository
   - Click "Import"

3. **Configure Environment Variables**
   Add these in Vercel:
   
   ```env
   DATABASE_URL=your-production-database-url
   NEXTAUTH_URL=https://your-app-name.vercel.app
   NEXTAUTH_SECRET=generate-a-new-secure-secret
   ```

   To generate NEXTAUTH_SECRET:
   ```bash
   openssl rand -base64 32
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your app is live! 🎉

### Step 4: Setup Database

After first deployment, run migrations:

1. **Install Vercel CLI** (locally)
   ```bash
   npm i -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Link Project**
   ```bash
   vercel link
   ```

4. **Run Migrations**
   ```bash
   vercel env pull .env.production
   npx prisma migrate deploy
   ```

5. **Seed Database** (optional)
   ```bash
   npm run db:seed
   ```

### Step 5: Configure Custom Domain (Optional)

1. In Vercel Dashboard → Settings → Domains
2. Add your domain (e.g., apnacircle.com)
3. Follow DNS setup instructions
4. Update NEXTAUTH_URL to your domain

---

## 🔧 Environment Variables

### Required for Production

```env
# Database (Production)
DATABASE_URL="postgresql://user:pass@host/apnacircle?sslmode=require"

# NextAuth
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-super-secret-key-32-chars-minimum"
```

### Optional (Future Features)

```env
# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="app-specific-password"

# File Upload (Cloudinary)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Payments (Razorpay)
RAZORPAY_KEY_ID="your-key-id"
RAZORPAY_KEY_SECRET="your-key-secret"
```

---

## 🔐 Security Checklist

Before going live:

- [ ] Change all default secrets
- [ ] Use strong NEXTAUTH_SECRET (32+ characters)
- [ ] Enable SSL on database connection
- [ ] Set up CORS if needed
- [ ] Review Prisma migrations
- [ ] Test authentication flow
- [ ] Verify environment variables
- [ ] Enable rate limiting (future)
- [ ] Setup monitoring
- [ ] Configure backups

---

## 📊 Post-Deployment

### 1. Database Migrations

For future schema changes:

```bash
# Make changes to prisma/schema.prisma
npx prisma migrate dev --name description

# Deploy to production
npx prisma migrate deploy
```

### 2. Monitoring

**Vercel Analytics** (Built-in)
- Automatic performance monitoring
- Real-time visitor stats
- Web vitals tracking

**Additional Tools**
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Google Analytics**: User analytics

### 3. Backups

**Database Backups**
- Neon: Automatic daily backups (free tier)
- Supabase: Automatic backups (pro plan)
- Manual: Export via Prisma Studio

### 4. Performance Optimization

- [ ] Enable image optimization (Next.js)
- [ ] Setup CDN (automatic with Vercel)
- [ ] Optimize database queries
- [ ] Add caching where needed
- [ ] Compress images
- [ ] Lazy load components

---

## 🔄 Continuous Deployment

### Automatic Deployments

With Vercel + GitHub:
1. Push to `main` branch
2. Vercel automatically builds
3. Deployment goes live
4. Rollback available if needed

### Branch Previews

- Push to any branch
- Get preview URL
- Test before merging
- Share with team

### Deploy Commands

```bash
# Push to GitHub (triggers deployment)
git add .
git commit -m "your message"
git push

# Manual deploy via CLI
vercel --prod
```

---

## 🌍 Custom Domain Setup

### Step 1: Purchase Domain
- Namecheap, GoDaddy, Google Domains, etc.
- Recommend: Namecheap or Google Domains

### Step 2: Configure DNS

In Vercel Dashboard:
1. Go to Settings → Domains
2. Add your domain
3. Follow DNS instructions

Example for Namecheap:
```
A Record: @ → 76.76.21.21
CNAME: www → cname.vercel-dns.com
```

### Step 3: Update Environment

```env
NEXTAUTH_URL="https://apnacircle.com"
```

Wait for DNS propagation (5 mins - 48 hours)

---

## 📱 Multi-Environment Setup

### Development
```env
DATABASE_URL="postgresql://localhost:5432/apnacircle_dev"
NEXTAUTH_URL="http://localhost:3000"
```

### Staging
```env
DATABASE_URL="postgresql://staging-db-url"
NEXTAUTH_URL="https://staging.apnacircle.com"
```

### Production
```env
DATABASE_URL="postgresql://prod-db-url"
NEXTAUTH_URL="https://apnacircle.com"
```

---

## 🐛 Troubleshooting

### Build Failures

**"Cannot find module"**
```bash
# Add to package.json
"engines": {
  "node": "18.x"
}
```

**Prisma Issues**
```bash
# Add to package.json scripts
"postinstall": "prisma generate"
```

### Database Connection Issues

- Verify DATABASE_URL is correct
- Check SSL mode (`?sslmode=require` for cloud DBs)
- Verify IP whitelist (some providers)
- Test connection with Prisma Studio

### Authentication Issues

- Verify NEXTAUTH_URL matches your domain
- Check NEXTAUTH_SECRET is set
- Clear browser cookies
- Check callback URLs

### Performance Issues

- Enable Edge runtime where possible
- Optimize database queries (add indexes)
- Use Next.js Image component
- Enable caching headers

---

## 📈 Scaling

### Database Scaling

**Neon**
- Free: 0.5 GB storage
- Pro: 10 GB storage, connection pooling
- Scale: Unlimited

**Optimization**
- Add database indexes
- Use connection pooling
- Implement query caching
- Archive old data

### Application Scaling

Vercel automatically scales:
- Edge locations worldwide
- Automatic load balancing
- Serverless functions
- CDN for static assets

For high traffic:
- Upgrade Vercel plan
- Implement Redis caching
- Use database read replicas
- Optimize API routes

---

## 💰 Cost Estimation

### Free Tier (Up to 100 users)
- **Hosting**: Vercel Free ($0)
- **Database**: Neon Free ($0)
- **Total**: $0/month

### Starter (Up to 1,000 users)
- **Hosting**: Vercel Pro ($20/month)
- **Database**: Neon Pro ($19/month)
- **Total**: ~$39/month

### Growth (Up to 10,000 users)
- **Hosting**: Vercel Pro ($20/month)
- **Database**: Neon Scale ($69/month)
- **Monitoring**: Sentry ($26/month)
- **Total**: ~$115/month

### Scale (10,000+ users)
- Custom enterprise pricing
- Dedicated infrastructure
- Advanced features

---

## ✅ Pre-Launch Checklist

### Technical
- [ ] All features tested
- [ ] Database backed up
- [ ] SSL certificate active
- [ ] Environment variables set
- [ ] Custom domain configured
- [ ] Analytics setup
- [ ] Error tracking active
- [ ] Performance optimized

### Legal & Compliance
- [ ] Terms of Service
- [ ] Privacy Policy
- [ ] Cookie consent
- [ ] Data protection (GDPR if applicable)

### Marketing
- [ ] Social media profiles
- [ ] Landing page optimized
- [ ] SEO meta tags
- [ ] Google Search Console
- [ ] Email marketing setup

---

## 🎯 Post-Launch

### Week 1
- Monitor errors daily
- Track performance metrics
- Gather user feedback
- Fix critical bugs

### Month 1
- Analyze user behavior
- Optimize based on data
- Add requested features
- Scale infrastructure if needed

### Ongoing
- Regular security updates
- Feature releases
- Performance monitoring
- User support

---

## 🆘 Support Resources

### Vercel
- Docs: https://vercel.com/docs
- Discord: https://vercel.com/discord
- Status: https://vercel-status.com

### Neon
- Docs: https://neon.tech/docs
- Discord: https://discord.gg/92vNTzKDGp
- Support: support@neon.tech

### Next.js
- Docs: https://nextjs.org/docs
- GitHub: https://github.com/vercel/next.js
- Discord: https://nextjs.org/discord

---

**Ready to launch! 🚀**

*Remember: Start small, test thoroughly, and scale gradually.*
