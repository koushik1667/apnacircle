# 🔐 Google OAuth Setup Guide for ApnaCircle

## Overview
This guide will help you set up Google Sign-In for your ApnaCircle application.

---

## 📋 Prerequisites
- Google Account
- ApnaCircle application running locally

---

## 🚀 Step-by-Step Setup

### Step 1: Create Google Cloud Project

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create a New Project**
   - Click on the project dropdown (top left)
   - Click "New Project"
   - Name: `ApnaCircle` (or your preferred name)
   - Click "Create"

3. **Select Your Project**
   - Make sure your new project is selected in the dropdown

---

### Step 2: Enable Google+ API

1. **Navigate to APIs & Services**
   - In the left sidebar, click "APIs & Services" → "Library"

2. **Search for Google+ API**
   - Search: "Google+ API"
   - Click on "Google+ API"
   - Click "Enable"

---

### Step 3: Create OAuth 2.0 Credentials

1. **Go to Credentials Page**
   - Click "APIs & Services" → "Credentials"

2. **Configure OAuth Consent Screen** (First Time Only)
   - Click "OAuth consent screen" tab
   - Choose "External" (for testing)
   - Click "Create"
   
   **Fill in the required information:**
   - App name: `ApnaCircle`
   - User support email: Your email
   - Developer contact: Your email
   - Click "Save and Continue"
   
   **Scopes:**
   - Click "Add or Remove Scopes"
   - Add: `./auth/userinfo.email`
   - Add: `./auth/userinfo.profile`
   - Click "Update" then "Save and Continue"
   
   **Test Users:** (Optional for development)
   - Add your email address
   - Click "Save and Continue"
   
   - Click "Back to Dashboard"

3. **Create OAuth Client ID**
   - Go back to "Credentials" tab
   - Click "+ CREATE CREDENTIALS"
   - Select "OAuth client ID"
   
   **Configure OAuth Client:**
   - Application type: "Web application"
   - Name: `ApnaCircle Web Client`
   
   **Authorized JavaScript origins:**
   - Add: `http://localhost:3000`
   - Add: `http://localhost:3001` (backup port)
   
   **Authorized redirect URIs:**
   - Add: `http://localhost:3000/api/auth/callback/google`
   - Add: `http://localhost:3001/api/auth/callback/google`
   
   - Click "Create"

4. **Copy Your Credentials**
   - You'll see a modal with:
     - **Client ID** (looks like: `xxxxx.apps.googleusercontent.com`)
     - **Client Secret** (random string)
   - **Keep this window open** or download the JSON file

---

### Step 4: Update Environment Variables

1. **Open `.env.local` file** in your project

2. **Update Google OAuth credentials:**
   ```env
   # Google OAuth
   GOOGLE_CLIENT_ID="your-actual-client-id-here.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="your-actual-client-secret-here"
   ```

3. **Replace the placeholders** with your actual credentials from Step 3

4. **Save the file**

---

### Step 5: Restart Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

---

## ✅ Testing Google Sign-In

### Test Login Flow:

1. **Go to Login Page**
   - Navigate to: http://localhost:3000/login

2. **Click "Sign in with Google"**
   - You should see the Google login popup
   
3. **Select Your Google Account**
   - Choose the account you want to use

4. **First Time Users:**
   - If you're a new user, you'll need to register first
   - The system requires users to be registered in the database
   - Register normally, then use Google Sign-In

5. **Returning Users:**
   - If your email is already registered, you'll be logged in
   - Redirected to dashboard

---

## 🔒 Important Security Notes

### For Production Deployment:

1. **Update Authorized Origins:**
   - Add your production domain:
     - `https://yourdomain.com`

2. **Update Redirect URIs:**
   - Add production callback:
     - `https://yourdomain.com/api/auth/callback/google`

3. **OAuth Consent Screen:**
   - Submit for Google verification
   - Change from "Testing" to "In Production"

4. **Environment Variables:**
   - Never commit `.env.local` to Git
   - Use secure environment variable management in production

---

## 🎯 How Google Sign-In Works

### Current Implementation:

1. **User clicks "Sign in with Google"**
2. **Google OAuth popup opens**
3. **User authenticates with Google**
4. **Google returns user info (email, name)**
5. **System checks if email exists in database:**
   - ✅ **Exists:** User is logged in
   - ❌ **Not exists:** Login is denied (must register first)
6. **User redirected to dashboard**

### User Registration Required:

- Users must register through normal registration flow first
- This ensures they select a community and provide required info
- After registration, they can use Google Sign-In

---

## 🐛 Troubleshooting

### Error: "redirect_uri_mismatch"
**Problem:** Redirect URI not authorized  
**Solution:**
- Check that redirect URI in Google Console exactly matches:
  - `http://localhost:3000/api/auth/callback/google`
- Check that NEXTAUTH_URL in `.env.local` is:
  - `http://localhost:3000`
- Restart dev server after changes

### Error: "invalid_client"
**Problem:** Client ID or Secret is incorrect  
**Solution:**
- Double-check credentials in `.env.local`
- Make sure no extra spaces or quotes
- Regenerate credentials if needed

### Error: "Access blocked: ApnaCircle has not completed the Google verification process"
**Problem:** App is in testing mode  
**Solution:**
- Add your email as a test user in OAuth consent screen
- OR publish the app (for production)

### Google Sign-In button doesn't work
**Problem:** Missing or incorrect credentials  
**Solution:**
- Check `.env.local` has correct values
- Restart dev server
- Check browser console for errors

### User can't login with Google
**Problem:** Email not registered in database  
**Solution:**
- User must register first using normal registration
- Use same email for Google account
- Then Google Sign-In will work

---

## 📝 Example `.env.local` Configuration

```env
# Database - Using SQLite for quick local development
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"

# Google OAuth (Replace with your actual credentials)
GOOGLE_CLIENT_ID="123456789-abcdefghijklmnop.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abc123def456ghi789"

# Optional: Email Configuration (for future use)
# SMTP_HOST=""
# SMTP_PORT=""
# SMTP_USER=""
# SMTP_PASSWORD=""
```

---

## 🎨 UI Features Added

### Login Page (`/login`)
- ✅ "Or continue with" divider
- ✅ Google Sign-In button with Google logo
- ✅ Styled to match existing design
- ✅ Hover effects

### Register Page (`/register`)
- ✅ "Or continue with" divider
- ✅ "Sign up with Google" button
- ✅ Consistent styling

---

## 🔄 User Flow Diagram

```
┌─────────────────┐
│  User clicks    │
│ Google Sign-In  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Google OAuth   │
│     Popup       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ User selects    │
│ Google account  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Check email    │
│  in database    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
  Found    Not Found
    │         │
    │         ▼
    │    ┌─────────┐
    │    │ Denied  │
    │    │ (Must   │
    │    │register)│
    │    └─────────┘
    │
    ▼
┌─────────────────┐
│  Login Success  │
│  → Dashboard    │
└─────────────────┘
```

---

## ✨ Future Enhancements (Optional)

### Possible Improvements:
- Auto-create user account on Google Sign-In
- Link Google account to existing account
- Support multiple OAuth providers (Facebook, GitHub)
- Social profile picture import
- Remember last login method

---

## 📚 Additional Resources

- [NextAuth.js Google Provider Docs](https://next-auth.js.org/providers/google)
- [Google Cloud Console](https://console.cloud.google.com/)
- [Google OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)

---

## ✅ Verification Checklist

Before going live, verify:

- [ ] Google Cloud project created
- [ ] OAuth consent screen configured
- [ ] OAuth client ID created
- [ ] Authorized origins added
- [ ] Redirect URIs added
- [ ] Credentials copied to `.env.local`
- [ ] Dev server restarted
- [ ] Google Sign-In button appears
- [ ] Test login works
- [ ] User redirected to dashboard
- [ ] Production URLs added (when deploying)

---

**Setup Complete!** 🎉

Users can now sign in with their Google accounts on ApnaCircle!
