# 🎯 Getting Started with ApnaCircle

Welcome! This guide will help you get ApnaCircle running on your local machine.

## 📚 What You'll Learn

By the end of this guide, you'll have:
- ✅ A fully functional ApnaCircle instance running locally
- ✅ Sample communities and data to explore
- ✅ Understanding of core features
- ✅ Ability to develop and customize

## 🏃‍♂️ Two Paths to Get Started

### Path 1: Quick Start (5 minutes) - RECOMMENDED
Perfect if you just want to see it working fast.

👉 Follow: `docs/QUICKSTART.md`

### Path 2: Detailed Setup (15 minutes)
Perfect if you want to understand every step.

👉 Follow: `SETUP.md`

---

## 📖 What Is ApnaCircle?

ApnaCircle is a hyperlocal community marketplace where:

1. **Residents** can find trusted service providers (plumber, electrician, tutor) within their own apartment complex
2. **Service Providers** can offer their services to neighbors
3. **Community Members** can connect for carpooling, tool sharing, sports partners

### The Magic: Trust Through Proximity
Unlike other platforms, every user belongs to a specific residential community. This means:
- Reviews are from actual neighbors ("Mrs. Sharma from Block-B")
- Service providers live or work in your area
- Lower costs due to proximity
- Faster response times

---

## 🗂️ Project Structure Guide

Here's what each folder/file does:

```
apnacircle/
│
├── 📁 app/                     # Main application code (Next.js 14)
│   ├── (auth)/                # Login & Registration pages
│   ├── api/                   # Backend API endpoints
│   ├── dashboard/             # Main dashboard after login
│   ├── layout.tsx             # Overall page structure
│   ├── page.tsx               # Landing page (home)
│   └── globals.css            # Styling
│
├── 📁 components/             # Reusable UI components
│   └── Navbar.tsx            # Navigation bar
│
├── 📁 lib/                    # Utility functions
│   ├── auth.ts               # Authentication setup
│   ├── prisma.ts             # Database connection
│   └── utils.ts              # Helper functions
│
├── 📁 prisma/                 # Database
│   ├── schema.prisma         # Database structure
│   └── seed.ts               # Sample data generator
│
├── 📁 types/                  # TypeScript type definitions
│
├── 📁 docs/                   # Additional documentation
│
├── 📄 .env.local              # Your environment variables (SECRET!)
├── 📄 .env.example            # Template for env variables
├── 📄 package.json            # Project dependencies
├── 📄 README.md               # Main documentation
├── 📄 SETUP.md                # Setup instructions
├── 📄 FEATURES.md             # Feature documentation
└── 📄 ARCHITECTURE.md         # Technical architecture
```

---

## 🎓 Understanding the Tech Stack

### Frontend (What Users See)
- **Next.js 14**: React framework for building web apps
- **TypeScript**: JavaScript with types (prevents bugs)
- **Tailwind CSS**: Utility-first styling
- **React Hot Toast**: Pretty notifications

### Backend (Server Logic)
- **Next.js API Routes**: Server-side code
- **NextAuth.js**: Handles login/logout
- **Prisma**: Talks to the database
- **PostgreSQL**: Stores all data

### Why These Choices?
- **Modern**: Latest technologies (2024)
- **Type-Safe**: Catches errors before runtime
- **Fast**: Optimized for performance
- **Scalable**: Can grow from 100 to 100,000 users

---

## 🚀 Setup Steps Explained

### Step 1: Install Dependencies
```bash
npm install
```

**What happens**: Downloads all required packages (React, Next.js, Prisma, etc.)

### Step 2: Setup Database
You need a PostgreSQL database. Two options:

**Option A: Cloud (Easier)**
- Go to https://neon.tech (free tier available)
- Create account → New project → Copy connection string

**Option B: Local**
- Install PostgreSQL on your computer
- Create a database called "apnacircle"

### Step 3: Configure Environment
Update `.env.local` with your database connection:
```env
DATABASE_URL="your-postgres-connection-string"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="random-secret-key"
```

### Step 4: Create Database Tables
```bash
npx prisma migrate dev --name init
```

**What happens**: Creates tables (users, communities, services, etc.) in your database

### Step 5: Add Sample Data
```bash
npm run db:seed
```

**What happens**: Adds 3 sample communities so you can test

### Step 6: Start the App
```bash
npm run dev
```

**What happens**: Starts the development server at http://localhost:3000

---

## 🎮 Your First Actions

### 1. Explore Landing Page
- Open http://localhost:3000
- See the features and design
- Click "Sign Up"

### 2. Create an Account
- Fill in your details
- Select "Greenwood Residency" (sample community)
- Choose "Resident" role
- Sign up!

### 3. Login
- Use your email and password
- You'll see the dashboard

### 4. Explore Features
Try these quick actions:
- Click "Request a Service" (create a mock request)
- Click "Browse Services" (see available providers)
- Check out "Community" features

---

## 🔧 Development Workflow

### Making Changes

1. **Edit a file** (e.g., `app/page.tsx`)
2. **Save** (Ctrl+S / Cmd+S)
3. **See changes instantly** in browser (hot reload)

### Common Tasks

**View Database**
```bash
npx prisma studio
```
Opens a GUI to see/edit data at http://localhost:5555

**Reset Database** (⚠️ Deletes all data)
```bash
npx prisma migrate reset
```

**Update Database Schema**
1. Edit `prisma/schema.prisma`
2. Run: `npx prisma migrate dev --name description`

---

## 📊 Database Overview

### Main Tables

**Users**
- Stores resident and service provider accounts
- Links to a community
- Has roles (RESIDENT, SERVICE_PROVIDER, ADMIN)

**Communities**
- Residential complexes (e.g., "Greenwood Residency")
- Has address, city, pincode

**ServiceProvider**
- Extended profile for service providers
- Categories, rates, verification status

**ServiceRequest**
- Posted by residents when they need help
- Category (plumbing, electrical, etc.)
- Budget, urgency

**ServiceOffer**
- Providers submit offers for requests
- Quoted price, estimated time

**Review**
- Ratings and feedback
- From one user to another

### Sample Data
After seeding, you get:

1. **Greenwood Residency** - Mumbai, 400001
2. **Sunrise Apartments** - Bangalore, 560001
3. **Royal Heights** - Delhi, 110001

---

## 🎯 Next Steps

### For Learning
1. ✅ Get the app running (you're doing this now!)
2. 📖 Read `FEATURES.md` to see all capabilities
3. 🏗️ Read `ARCHITECTURE.md` to understand the design
4. 💻 Start modifying code to learn

### For Development
1. 🔨 Implement remaining features (see FEATURES.md)
2. 🎨 Customize the design
3. 🚀 Add new features
4. 📱 Build mobile app version

### For Production
1. 🔐 Change all secrets in `.env.local`
2. 🌐 Deploy to Vercel (see README.md)
3. 💾 Use production database
4. 📊 Setup monitoring

---

## 🐛 Troubleshooting

### "Can't connect to database"
- ✅ Check DATABASE_URL in `.env.local`
- ✅ Verify database exists
- ✅ Check internet connection (for cloud DB)

### "Module not found"
```bash
npm install
npx prisma generate
```

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```

### "Prisma Client errors"
```bash
npx prisma generate
```

### Database looks empty
```bash
npm run db:seed
```

---

## 📚 Learning Resources

### Next.js
- Official Docs: https://nextjs.org/docs
- Learn Next.js: https://nextjs.org/learn

### Prisma
- Docs: https://www.prisma.io/docs
- Database Guide: https://www.prisma.io/docs/concepts

### TypeScript
- Handbook: https://www.typescriptlang.org/docs/handbook/
- For Beginners: https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html

### Tailwind CSS
- Docs: https://tailwindcss.com/docs
- Playground: https://play.tailwindcss.com/

---

## 🤝 Need Help?

1. **Check Documentation**
   - README.md - Main docs
   - SETUP.md - Setup help
   - FEATURES.md - Feature list
   - ARCHITECTURE.md - Technical details

2. **Common Issues**
   - Read the Troubleshooting section above
   - Check if all environment variables are set
   - Verify Node.js version (18+)

3. **Debug Mode**
   - Check browser console (F12)
   - Check terminal for errors
   - Use `console.log()` to debug

---

## 🎉 Success Checklist

Before you start developing, make sure:

- [ ] Dependencies installed (`npm install`)
- [ ] Database connected (check `.env.local`)
- [ ] Migrations run (`npx prisma migrate dev`)
- [ ] Sample data loaded (`npm run db:seed`)
- [ ] App running (`npm run dev`)
- [ ] Can access http://localhost:3000
- [ ] Can sign up and login
- [ ] Can view dashboard

All checked? **You're ready to build! 🚀**

---

## 💡 Pro Tips

1. **Use Prisma Studio**: Best way to see your data
   ```bash
   npx prisma studio
   ```

2. **Hot Reload**: Changes appear instantly while dev server runs

3. **TypeScript**: Hover over code in VS Code to see types

4. **Tailwind**: Use browser inspector to see applied classes

5. **Git**: Commit often, even for small changes

---

## 🚀 What to Build Next

Some ideas to extend ApnaCircle:

### Easy (Beginner)
- [ ] Add more service categories
- [ ] Customize colors/theme
- [ ] Add footer with links
- [ ] Create an About page

### Medium (Intermediate)
- [ ] Service request creation page
- [ ] Provider profile page
- [ ] Image upload functionality
- [ ] Email notifications

### Hard (Advanced)
- [ ] Real-time chat
- [ ] Payment integration
- [ ] Mobile app (React Native)
- [ ] Admin dashboard

---

## 📖 Documentation Index

Quick links to all documentation:

| File | Purpose |
|------|---------|
| `README.md` | Main documentation, deployment guide |
| `SETUP.md` | Detailed setup instructions |
| `FEATURES.md` | Complete feature list and roadmap |
| `ARCHITECTURE.md` | Technical architecture deep-dive |
| `PROJECT_SUMMARY.md` | High-level project overview |
| `docs/QUICKSTART.md` | 5-minute quick start guide |
| `GETTING_STARTED.md` | This file - comprehensive starter guide |

---

**Ready? Let's build something amazing! 🎊**

*Remember: Every expert was once a beginner. Start small, learn continuously, and have fun!* ✨
