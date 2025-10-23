# ApnaCircle - Hyperlocal Community Marketplace

A modern marketplace platform restricted to specific residential areas or apartment complexes, enabling residents to find trusted, verified service providers within their community.

## 🌟 Features

### Core Features
- **Community Verification**: Service providers verified and rated by actual neighbors
- **Service Marketplace**: Post requirements and receive offers from verified providers
- **Multiple Service Categories**: Plumbing, Electrical, Cooking, Tutoring, Babysitting, and more
- **User Roles**: Residents and Service Providers with tailored experiences

### Community Features
- **Carpooling**: Share rides with neighbors
- **Tool Sharing/Rental**: Share or rent tools like drill machines, ladders, etc.
- **Sports Partners**: Find partners for sports activities
- **Reviews & Ratings**: Community-driven trust system

### Security & Trust
- User authentication with NextAuth.js
- Community-restricted access
- Optional background checks for service providers
- Transparent pricing and ratings

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Validation**: Zod
- **UI Components**: Custom components with Lucide icons
- **Notifications**: React Hot Toast

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd "c:\Users\Candeur\apnacircle folder"
npm install
```

### 2. Database Setup

#### Option A: Local PostgreSQL
1. Install PostgreSQL on your machine
2. Create a new database:
```sql
CREATE DATABASE apnacircle;
```

#### Option B: Cloud Database (Recommended for Quick Start)
Use a free PostgreSQL instance from:
- [Supabase](https://supabase.com)
- [Neon](https://neon.tech)
- [Railway](https://railway.app)

### 3. Configure Environment Variables

Update `.env.local` file with your database connection:

```env
# Database - Replace with your PostgreSQL connection string
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/apnacircle?schema=public"

# NextAuth - Change the secret in production
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
```

To generate a secure NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### 4. Initialize Database

Run Prisma migrations to create tables:

```bash
npx prisma migrate dev --name init
```

Seed the database with sample communities:

```bash
npx prisma db seed
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Database Schema

The application uses the following main models:

- **User**: Community members (residents & service providers)
- **Community**: Residential areas/apartment complexes
- **ServiceProvider**: Extended profile for service providers
- **ServiceRequest**: Service requirements posted by residents
- **ServiceOffer**: Offers from providers for specific requests
- **Review**: Community ratings and feedback
- **CarpoolPost**: Carpooling offers
- **ToolPost**: Tool sharing/rental listings
- **SportsPartnerPost**: Sports partner requests

## 🎯 Getting Started

### First-Time Setup

1. **Create Sample Community** (if not using seed):
   - Go to the API at `/api/communities`
   - Or add via Prisma Studio: `npx prisma studio`

2. **Register an Account**:
   - Visit `/register`
   - Fill in your details
   - Select your community
   - Choose role: Resident or Service Provider

3. **Explore Features**:
   - Post a service request
   - Browse available providers
   - Explore community features

### For Service Providers

After registering as a service provider:
1. Complete your provider profile
2. Select service categories
3. Set your hourly rate
4. Upload verification documents
5. Start receiving service requests

## 🔒 Security Features

- Passwords hashed with bcrypt
- JWT-based session management
- Protected routes with middleware
- Community-restricted access
- Input validation with Zod schemas

## 💰 Monetization Strategy

- Small convenience fee on transactions
- Premium features for residential societies
- Optional background check services
- Featured provider listings

## 🗂️ Project Structure

```
apnacircle/
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── api/             # API routes
│   ├── dashboard/       # Main application
│   └── layout.tsx       # Root layout
├── components/          # Reusable components
├── lib/                 # Utility functions
├── prisma/              # Database schema
├── types/               # TypeScript types
└── public/              # Static assets
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (Database GUI)
- `npx prisma migrate dev` - Create new migration

## 🔄 Database Management

View and manage your data:
```bash
npx prisma studio
```

Create a new migration:
```bash
npx prisma migrate dev --name description_of_changes
```

Reset database (⚠️ deletes all data):
```bash
npx prisma migrate reset
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import repository to [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Environment Variables for Production

Set these in your deployment platform:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`

## 🤝 Contributing

This is a personal project, but suggestions are welcome!

## 📄 License

This project is created for educational and demonstration purposes.

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🆘 Troubleshooting

### Common Issues

**Database connection error**:
- Verify your DATABASE_URL is correct
- Ensure PostgreSQL is running
- Check firewall settings for cloud databases

**Authentication not working**:
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies and try again

**Prisma Client errors**:
```bash
npx prisma generate
```

## 📧 Support

For issues or questions, please check the documentation or create an issue in the repository.

---

**Built with ❤️ for building stronger communities**
