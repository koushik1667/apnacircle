# ApnaCircle - Technical Architecture

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Client Layer                            │
│  (Next.js 14 with React Server Components & Client)         │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Pages   │  │Components│  │   Forms  │  │  Layouts │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└────────────────────────┬─────────────────────────────────────┘
                         │
                    HTTP/HTTPS
                         │
┌────────────────────────▼─────────────────────────────────────┐
│                   API Layer (Next.js)                        │
│                                                              │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │  REST API Routes │  │  Auth Handlers   │                │
│  │  /api/*          │  │  NextAuth.js     │                │
│  └──────────────────┘  └──────────────────┘                │
└────────────────────────┬─────────────────────────────────────┘
                         │
                    Prisma ORM
                         │
┌────────────────────────▼─────────────────────────────────────┐
│              Database Layer (PostgreSQL)                     │
│                                                              │
│  ┌────────┐ ┌────────┐ ┌─────────┐ ┌───────────┐          │
│  │ Users  │ │Services│ │Community│ │  Reviews  │          │
│  └────────┘ └────────┘ └─────────┘ └───────────┘          │
└──────────────────────────────────────────────────────────────┘
```

## Technology Stack Details

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks + Server State
- **Forms**: React Hook Form + Zod validation
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js (Next.js API Routes)
- **API**: RESTful API (Next.js Route Handlers)
- **Authentication**: NextAuth.js v4
- **Password Hashing**: bcryptjs
- **Validation**: Zod schemas

### Database
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Migration**: Prisma Migrate
- **Schema Management**: Prisma Schema

## Data Flow

### User Authentication Flow

```
User → Login Page → API /api/auth/signin
                         ↓
                   NextAuth.js validates
                         ↓
                   Prisma queries User
                         ↓
                   bcrypt compares password
                         ↓
                   JWT token generated
                         ↓
                   Session created
                         ↓
                   Redirect to /dashboard
```

### Service Request Flow

```
Resident                    System                   Provider
   │                          │                          │
   ├──Post Request────────────→ API validates           │
   │                          ↓                          │
   │                    Save to DB                       │
   │                          ↓                          │
   │                    Notify providers                 │
   │                          │                          │
   │                          ←──────Browse Requests────┤
   │                          │                          │
   │                          ←──────Submit Offer───────┤
   │                          ↓                          │
   │                    Save offer to DB                 │
   │                          ↓                          │
   ←──Notification: New Offer─┤                          │
   │                          │                          │
   ├──Accept Offer────────────→ Update status            │
   │                          ↓                          │
   │                    Notify provider                  │
   │                          │                          │
   │                          ←──────Provide Service────┤
   │                          │                          │
   ├──Leave Review────────────→ Update ratings           │
   │                          ↓                          │
   │                    Update provider score            │
```

## Database Schema

### Core Entities

```
User
├── id (PK)
├── email (unique)
├── password (hashed)
├── name
├── role (RESIDENT | SERVICE_PROVIDER | ADMIN)
├── communityId (FK)
├── block, flat
└── timestamps

Community
├── id (PK)
├── name
├── address, city, state, pincode
├── isPremium
└── timestamps

ServiceProvider
├── id (PK)
├── userId (FK, unique)
├── categories[]
├── description
├── hourlyRate
├── verificationStatus
├── rating, totalReviews
└── timestamps

ServiceRequest
├── id (PK)
├── creatorId (FK)
├── category
├── title, description
├── budget, urgency
├── status
└── timestamps

ServiceOffer
├── id (PK)
├── requestId (FK)
├── providerId (FK)
├── quotedPrice
├── isAccepted
└── timestamps

Review
├── id (PK)
├── authorId (FK)
├── targetId (FK)
├── rating (1-5)
├── comment
└── timestamp
```

## API Routes

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout
- `POST /api/register` - User registration

### Communities
- `GET /api/communities` - List communities
- `POST /api/communities` - Create community (admin)

### Services (Future)
- `GET /api/services/requests` - List service requests
- `POST /api/services/requests` - Create service request
- `GET /api/services/requests/:id` - Get request details
- `POST /api/services/offers` - Submit offer
- `PUT /api/services/offers/:id/accept` - Accept offer

### Users (Future)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile
- `GET /api/users/:id/reviews` - Get user reviews

### Community Features (Future)
- `GET /api/carpool` - List carpool posts
- `POST /api/carpool` - Create carpool post
- `GET /api/tools` - List tool sharing posts
- `POST /api/tools` - Create tool post

## Security Architecture

### Authentication Security
- Passwords hashed with bcrypt (12 rounds)
- JWT tokens for session management
- HTTP-only cookies (production)
- CSRF protection (NextAuth.js)

### Authorization
- Middleware protects authenticated routes
- Community-based access control
- Role-based permissions (RESIDENT, SERVICE_PROVIDER, ADMIN)

### Data Validation
- Zod schemas for input validation
- Server-side validation on all API routes
- Client-side validation for UX

### Database Security
- Prisma prevents SQL injection
- Connection string in environment variables
- SSL connections (production)

## Performance Optimizations

### Frontend
- Server-side rendering (SSR)
- Static generation where possible
- Image optimization (Next.js Image)
- Code splitting (automatic)
- Font optimization (next/font)

### Database
- Indexed fields for fast queries
- Optimized queries with Prisma
- Connection pooling
- Query result caching (future)

### API
- Edge runtime for fast responses
- API route caching (future)
- Rate limiting (future)

## Deployment Architecture

### Production Setup

```
┌─────────────────────────────────────────┐
│           Vercel Edge Network           │
│  (CDN, Edge Functions, Global Deploy)   │
└───────────────┬─────────────────────────┘
                │
┌───────────────▼─────────────────────────┐
│         Next.js Application             │
│  (Serverless Functions on Vercel)       │
└───────────────┬─────────────────────────┘
                │
┌───────────────▼─────────────────────────┐
│      PostgreSQL Database (Cloud)        │
│  (Neon / Supabase / Railway)            │
└─────────────────────────────────────────┘
```

## Scalability Considerations

### Current Capacity
- Single community: ~1000 users
- Multiple communities: ~10,000 users
- Database: PostgreSQL handles millions of records

### Scaling Strategy

**Vertical Scaling** (Phase 1)
- Increase database resources
- Upgrade hosting tier
- Add connection pooling

**Horizontal Scaling** (Phase 2)
- Read replicas for database
- CDN for static assets
- Caching layer (Redis)

**Architecture Evolution** (Phase 3)
- Microservices for heavy features
- Message queue for async tasks
- Real-time services (WebSocket)

## Monitoring & Maintenance

### Monitoring (Future)
- Error tracking (Sentry)
- Performance monitoring (Vercel Analytics)
- Database monitoring (Prisma Pulse)
- User analytics (Google Analytics / Plausible)

### Backup Strategy
- Daily database backups
- Point-in-time recovery
- Automated backup testing

### Logging
- Application logs
- API request logs
- Error logs with stack traces
- Security event logs

## Development Workflow

```
Developer → Git Push → GitHub
                         ↓
                   GitHub Actions (CI)
                         ↓
                   Run Tests
                         ↓
                   Build Application
                         ↓
                   Deploy to Vercel
                         ↓
                   Run Migrations
                         ↓
                   Production Live
```

## Future Enhancements

### Technical Roadmap

1. **Real-time Features**
   - WebSocket integration
   - Live chat system
   - Real-time notifications

2. **Mobile App**
   - React Native application
   - Shared API backend
   - Push notifications

3. **Advanced Features**
   - AI-powered recommendations
   - Image recognition for verifications
   - Voice/Video calling
   - Payment gateway integration

4. **Infrastructure**
   - Kubernetes for orchestration
   - Microservices architecture
   - GraphQL API option
   - Multi-region deployment

---

**Architecture designed for scale and maintainability! 🏗️**
