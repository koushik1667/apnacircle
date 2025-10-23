# Quick Setup Guide for ApnaCircle

Follow these steps to get ApnaCircle running on your local machine:

## Step 1: Database Setup (Choose ONE option)

### Option A: Use Free Cloud Database (EASIEST - Recommended for Quick Start)

1. **Go to Neon.tech** (https://neon.tech)
   - Sign up for a free account
   - Create a new project
   - Copy the connection string (it looks like: `postgresql://user:pass@host/dbname`)

2. **Update `.env.local`**:
   ```env
   DATABASE_URL="your-connection-string-from-neon"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="apnacircle-secret-key-change-in-production"
   ```

### Option B: Local PostgreSQL

1. **Install PostgreSQL**:
   - Download from https://www.postgresql.org/download/
   - Install with default settings
   - Remember your postgres password

2. **Create Database**:
   Open pgAdmin or psql and run:
   ```sql
   CREATE DATABASE apnacircle;
   ```

3. **Update `.env.local`**:
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/apnacircle?schema=public"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="apnacircle-secret-key-change-in-production"
   ```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Setup Database Tables

```bash
npx prisma migrate dev --name init
```

When prompted, enter a name: `init`

## Step 4: Seed Sample Data

```bash
npm run db:seed
```

This creates 3 sample communities:
- Greenwood Residency (Mumbai)
- Sunrise Apartments (Bangalore)
- Royal Heights (Delhi)

## Step 5: Start the Application

```bash
npm run dev
```

Visit: http://localhost:3000

## Step 6: Create Your First Account

1. Click "Sign Up" 
2. Fill in your details
3. Select one of the sample communities
4. Choose your role (Resident or Service Provider)
5. Click "Create Account"

## Next Steps

After login, you can:
- ✅ Post service requests
- ✅ Browse service providers
- ✅ Explore community features (Carpool, Tools, Sports)
- ✅ Update your profile
- ✅ If you're a service provider, complete your provider profile

## Useful Commands

- **View Database**: `npx prisma studio`
- **Reset Database**: `npx prisma migrate reset` (⚠️ Deletes all data)
- **Generate Prisma Client**: `npx prisma generate`

## Troubleshooting

### "Can't reach database server"
- Check if PostgreSQL is running
- Verify DATABASE_URL in `.env.local`
- For Neon: Check internet connection

### "Prisma Client not found"
Run: `npx prisma generate`

### Port 3000 already in use
Stop other apps using port 3000, or change the port:
```bash
npm run dev -- -p 3001
```

## Need Help?

Check the main README.md for detailed documentation.

---

**Ready to build your community! 🎉**
ss