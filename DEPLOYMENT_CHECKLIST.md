# Deployment Checklist - OldTown BookStore

## Pre-Deployment Review Complete ✅

### Issues Fixed:
1. **API Endpoints Hardcoding**: Changed from `http://localhost:4001` to use `import.meta.env.VITE_API_URL` fallback
   - Files: `Login.jsx`, `Signup.jsx`
   - Allows dynamic API URLs for different environments

2. **Signup Component**: 
   - Fixed import statement: `import { toast }` instead of default import
   - Added dark-mode styling (dark:bg-slate-800, dark:text-white, etc.)
   - Fixed input types: email field now `type="email"`, password now `type="password"` (was text)
   - Changed close button from Link to button with history.back()
   - Added `type="submit"` to Signup button

3. **Login Component**:
   - Fixed password field from `type="text"` to `type="password"`
   - Updated API URL to use environment variable

4. **Backend (index.js)**:
   - Improved MongoDB connection error handling with process.exit(1)
   - Added validation that MONGODBURL environment variable exists
   - Template string for connection: `mongodb+srv://${MONGODBURL}`

5. **Created Environment Files**:
   - `.env.example` files added for both frontend and backend
   - Change sensitive values in actual `.env` before deployment

---

## Frontend Deployment (Vercel)

### Setup Steps:
1. **Add Environment Variables in Vercel Dashboard**:
   - Variable: `VITE_API_URL`
   - Value: `https://your-backend-domain.com` (or wherever your API is deployed)

2. **Build Configuration**:
   - Framework: Vite
   - Build Command: `npm run build` (already configured)
   - Output Directory: `dist`

3. **Root Directory**: Leave as default (root of repo)

### Local Testing Before Push:
```bash
cd frontend
npm run build
npm run preview
```

---

## Backend Deployment (Render/Railway/Heroku)

### Setup Steps:
1. **Add Environment Variables**:
   - `MONGODBURL`: Your MongoDB Atlas connection string
   - `PORT`: 4001 (or let platform assign)

2. **Ensure `.env` file is in `.gitignore`** (it already is)

3. **Start Command**: `npm start` (uses nodemon in dev)

### Production Note:
Add a `start` script that doesn't use nodemon:
```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

---

## CORS Configuration ✅
- Backend already has `app.use(cors())` - allows frontend requests
- Update if needed for specific domain in production

---

## Additional Security Notes:
- Never commit `.env` files (already in .gitignore)
- Use HTTPS for API calls in production
- Validate/authenticate user requests on backend
- Consider adding rate limiting to auth endpoints

---

## Pre-Push Checklist:
- [ ] All console logs reviewed (some can be removed for prod)
- [ ] No hardcoded localhost URLs (FIXED)
- [ ] `.env.example` files created (DONE)
- [ ] Dark mode styling complete (DONE)
- [ ] Form inputs have correct types (FIXED)
- [ ] Error handling in place (VERIFIED)
- [ ] API endpoints use environment variables (DONE)

**Status**: Ready for GitHub push and Vercel/Backend deployment
