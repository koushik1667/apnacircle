# ApnaCircle - Complete Feature Guide

## 🎯 Quick Start

### Login Credentials (Test Users)
```
Resident Account:
Email: john@example.com
Password: password123

Service Provider Account:
Email: jane@example.com
Password: password123
```

### Running the Application
```bash
npm run dev
```
Access at: **http://localhost:3000**

---

## 📱 Complete Feature List

### ✅ Authentication Features
- [x] User Login (`/login`)
- [x] User Registration (`/register`)
- [x] Password visibility toggle
- [x] Session management with NextAuth
- [x] Protected routes with middleware

### ✅ Dashboard Features
**Main Dashboard** (`/dashboard`)
- Quick action cards for all features
- Welcome message with user details
- Community information display
- Recent activity feed

### ✅ Service Marketplace Features

#### 1. Request a Service (`/dashboard/services/request`)
- Post service requirements
- Select from 11 categories:
  - Plumbing
  - Electrical
  - Cooking
  - Tutoring
  - Babysitting
  - Carpentry
  - Cleaning
  - Gardening
  - Painting
  - Appliance Repair
  - Other
- Set budget (optional)
- Set urgency level (Low/Normal/High/Urgent)
- Add detailed description

#### 2. Browse Services (`/dashboard/services/browse`)
- View all service providers in community
- Filter by category
- See provider ratings and reviews
- View years of experience
- Check hourly rates
- Contact providers directly
- See verification status

#### 3. My Service Requests (`/dashboard/services/my-requests`)
- View all your service requests
- Filter by status (Open/In Progress/Completed/Cancelled)
- See number of offers received
- Track request progress
- View urgency and budget information

#### 4. Become a Provider (`/dashboard/services/provider`)
- Register as service provider
- Select multiple service categories
- Set hourly rate (optional)
- Add experience details
- Write service description
- Verification process information

### ✅ Community Features

#### 1. Carpool (`/dashboard/community/carpool`)
- **Offer Rides:**
  - Set pickup/drop locations
  - Choose date and time
  - Specify available seats (1-6)
  - Set price per seat (optional - can be free)
  - Add additional details
- **Find Rides:**
  - Browse available carpool offers
  - See routes and timing
  - Check seat availability
  - Contact ride providers
  - View pricing

#### 2. Tool Sharing/Rental (`/dashboard/community/tools`)
- **List Tools:**
  - Add tool name and description
  - Choose: Free sharing OR Rent
  - Set rental price per day (if renting)
  - Mark availability status
  - Upload images (optional)
- **Borrow/Rent Tools:**
  - Browse available tools
  - Filter by type (Free/Rental)
  - See owner details and location
  - Contact tool owners
  - Check availability status

#### 3. Sports Partners (`/dashboard/community/sports`)
- **Find Partners:**
  - Select sport (Cricket, Badminton, Tennis, Football, etc.)
  - Set skill level (Beginner/Intermediate/Advanced)
  - Specify preferred time
  - Set location (e.g., Community courts)
  - Add additional details
- **Browse Requests:**
  - See all partner requests
  - Filter by sport
  - Check skill levels
  - View preferred timing
  - Contact potential partners

#### 4. Profile Management (`/dashboard/profile`)
- Update personal information
- Manage name, phone, block, flat details
- View email and community
- Profile avatar display

---

## 🔧 API Routes

### Authentication
- `POST /api/auth/[...nextauth]` - NextAuth handlers
- `POST /api/register` - User registration

### Services
- `GET /api/services/requests` - Fetch service requests
- `POST /api/services/requests` - Create service request
- `GET /api/services/providers` - Fetch service providers
- `POST /api/services/providers` - Register as provider

### Community
- `GET /api/community/carpool` - Fetch carpool posts
- `POST /api/community/carpool` - Create carpool offer
- `GET /api/community/tools` - Fetch tool posts
- `POST /api/community/tools` - List a tool
- `GET /api/community/sports` - Fetch sports partner requests
- `POST /api/community/sports` - Post partner request

### Utilities
- `GET /api/communities` - List all communities

---

## 🎨 User Interface Features

### Design Elements
- Responsive design (Mobile/Tablet/Desktop)
- Tailwind CSS styling
- Lucide React icons
- Toast notifications (React Hot Toast)
- Loading states
- Empty states with helpful messages
- Hover effects and transitions

### Navigation
- Top navbar with user menu
- Quick action cards
- Breadcrumb navigation
- Back buttons
- Call-to-action buttons

---

## 🔐 Security Features

1. **Authentication:**
   - Secure password hashing (bcrypt)
   - JWT-based sessions
   - Protected API routes
   - Middleware for route protection

2. **Data Validation:**
   - Required field validation
   - Type checking
   - Input sanitization
   - Form validation

3. **Authorization:**
   - User-specific data access
   - Community-based filtering
   - Session verification

---

## 📊 Database Schema

### Models:
- **User** - User accounts and profiles
- **Community** - Residential communities
- **ServiceProvider** - Provider profiles
- **ServiceRequest** - Service requests
- **ServiceOffer** - Provider offers
- **Review** - User reviews
- **CarpoolPost** - Carpool offers
- **ToolPost** - Tool sharing/rental
- **SportsPartnerPost** - Sports partner requests

---

## 🚀 Page Routes Summary

| Route | Description | Status |
|-------|-------------|--------|
| `/` | Landing page | ✅ |
| `/login` | Login page | ✅ |
| `/register` | Registration page | ✅ |
| `/dashboard` | Main dashboard | ✅ |
| `/dashboard/profile` | User profile | ✅ |
| `/dashboard/services/request` | Create service request | ✅ |
| `/dashboard/services/browse` | Browse providers | ✅ |
| `/dashboard/services/my-requests` | My requests | ✅ |
| `/dashboard/services/provider` | Become provider | ✅ |
| `/dashboard/community/carpool` | Carpool feature | ✅ |
| `/dashboard/community/tools` | Tool sharing | ✅ |
| `/dashboard/community/sports` | Sports partners | ✅ |

---

## 💡 Tips for Users

### For Residents:
1. Start by completing your profile
2. Browse available services in your community
3. Post service requests when needed
4. Use community features to connect with neighbors
5. Share tools you don't use frequently
6. Find carpool partners to save money

### For Service Providers:
1. Complete provider registration with detailed info
2. List all services you can provide
3. Keep your rates competitive
4. Respond quickly to service requests
5. Build good reviews for verification
6. Update availability regularly

---

## 🎯 No 404 Errors - All Pages Active!

Every link in the application is functional:
- ✅ All dashboard quick action cards work
- ✅ All navigation links are active
- ✅ All forms submit to working API routes
- ✅ All community features are live
- ✅ All service marketplace features operational

---

## 📝 Additional Notes

- The app uses SQLite for local development
- All data persists in `prisma/dev.db`
- Test users are pre-seeded with communities
- Password visibility toggle available on all auth forms
- Text input fields have proper dark text color
- All forms have proper validation

---

## 🐛 Troubleshooting

**Can't see password while typing?**
- Click the eye icon on the right of password field to toggle visibility

**404 Error on any page?**
- Ensure dev server is running on port 3000
- Check that NEXTAUTH_URL in .env.local matches: http://localhost:3000

**Login redirects back to login?**
- Verify NEXTAUTH_URL environment variable
- Restart dev server after changing .env.local
- Check browser console for errors

**Can't login?**
- Use test credentials: john@example.com / password123
- Or register a new account first

---

## 🔄 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Database commands
npx prisma db seed           # Seed test data
npx prisma studio           # Open database GUI
npx prisma migrate dev      # Run migrations

# Code quality
npm run lint                # Run ESLint
```

---

**Last Updated:** October 2025  
**Version:** 1.0.0  
**Status:** All Features Complete ✅
