# Authentication System Setup Guide

## Quick Start

### Step 1: Install Dependencies

First, ensure all required packages are installed:

```bash
cd sample_project
npm install
```

**Required Dependencies** (check if already installed):

```bash
npm install @tanstack/react-query
npm install react-hook-form
npm install zod
npm install tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Already Installed**:
- ✅ react
- ✅ react-router (v7)
- ✅ axios
- ✅ formik
- ✅ yup

### Step 2: Environment Configuration

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

2. Update `.env` with your backend API URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 3: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## File Structure Created

```
src/
├── auth/
│   ├── login.jsx              # Login page (updated)
│   └── signup.jsx             # Signup page (updated)
├── context/
│   └── AuthContext.jsx        # Auth Context with useAuth hook
├── hooks/
│   └── useAuthHooks.js        # Custom authentication hooks
├── router/
│   ├── Router.jsx             # Routes configuration (updated)
│   └── ProtectedRoute.jsx     # Protected route wrapper
├── services/
│   ├── Api.js                 # Axios instance with interceptors (updated)
│   └── authservice.js         # Auth API service (updated)
├── utils/
│   ├── validationSchemas.js   # Formik/Yup validation
│   ├── helpers.js             # Utility functions
│   └── ErrorBoundary.jsx      # Error boundary component
├── main.jsx                   # App entry point (updated)
└── index.css                  # Global styles with Tailwind (updated)

Root configs:
├── .env.example               # Environment variables template
├── tailwind.config.js         # Tailwind configuration (updated)
├── postcss.config.js          # PostCSS configuration
├── AUTHENTICATION_SYSTEM.md   # Full documentation
└── SETUP_GUIDE.md            # This file
```

## API Endpoints Implementation

Your backend (`SampleBackend`) should implement these endpoints:

### 1. Signup Endpoint

```javascript
// POST /api/auth/signup
app.post('/auth/signup', async (req, res) => {
  const { name, dob, phone, email, username, password } = req.body;
  
  // Validate input
  // Hash password
  // Create user
  // Generate JWT token
  
  res.json({
    success: true,
    token: 'jwt_token_here',
    user: {
      id: 'user_id',
      name,
      email,
      username,
      dob,
      phone
    }
  });
});
```

### 2. Login Endpoint

```javascript
// POST /api/auth/login
app.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;
  
  // Find user
  // Verify password
  // Generate JWT token
  
  res.json({
    success: true,
    token: 'jwt_token_here',
    user: {
      id: 'user_id',
      name: 'John Doe',
      email: 'john@example.com',
      username
    }
  });
});
```

### 3. Verify Token Endpoint

```javascript
// GET /api/auth/verify
app.get('/auth/verify', authenticateToken, (req, res) => {
  res.json({
    valid: true,
    user: req.user
  });
});
```

### 4. Get Current User Endpoint

```javascript
// GET /api/auth/me
app.get('/auth/me', authenticateToken, async (req, res) => {
  res.json({
    user: req.user
  });
});
```

### 5. Update Profile Endpoint

```javascript
// PUT /api/auth/updateprofile
app.put('/auth/updateprofile', authenticateToken, async (req, res) => {
  const { name, dob, phone, email, username } = req.body;
  
  // Update user in database
  
  res.json({
    success: true,
    user: {
      id: 'user_id',
      name,
      email,
      username,
      dob,
      phone
    }
  });
});
```

## Development Features

### 1. Form Validation

All forms use Formik + Yup validation with real-time feedback:

```javascript
// Example: Login form
const formik = useFormik({
  initialValues: { username: '', password: '' },
  validationSchema: loginValidationSchema,
  onSubmit: async (values) => { /* ... */ }
});
```

### 2. Automatic Token Management

- Token automatically sent with every request
- Token automatically removed on 401 errors
- User automatically redirected to login on token expiration

### 3. Protected Routes

```javascript
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

### 4. Error Handling

- API errors displayed to users
- Form validation errors show inline
- Error boundary catches unexpected crashes

### 5. Loading States

- Loading spinners during API calls
- Disabled buttons during submission
- Loading indicator on app initialization

## Testing the Authentication System

### 1. Test Signup Flow

1. Navigate to `http://localhost:5173/auth/signup`
2. Fill in all required fields
3. Click "Create Account"
4. Should redirect to dashboard if successful

### 2. Test Login Flow

1. Navigate to `http://localhost:5173/auth/login`
2. Enter username and password
3. Click "Sign In"
4. Should redirect to dashboard if successful

### 3. Test Protected Routes

1. Try accessing `/dashboard` without login
2. Should redirect to `/auth/login`

### 4. Test Token Persistence

1. Login successfully
2. Refresh the page (F5)
3. Should remain logged in (token restored from localStorage)

### 5. Test Logout

1. Click logout button in app
2. Should redirect to login page
3. Token should be cleared from localStorage

## Common Issues and Solutions

### Issue: "CORS Error" from API

**Solution**: Make sure backend has CORS enabled:

```javascript
const cors = require('cors');
app.use(cors());
```

### Issue: "401 Unauthorized" on protected routes

**Solution**: 
1. Check token is being stored in localStorage with key `authToken`
2. Verify token format matches `Authorization: Bearer TOKEN`
3. Check token expiration on backend

### Issue: Form validation errors not showing

**Solution**: Ensure field is marked as touched:

```javascript
<input onBlur={formik.handleBlur} /* ... */ />
```

### Issue: Styles not showing (Tailwind not working)

**Solution**: 
1. Ensure `@tailwind` directives are in `index.css`
2. Run `npm run dev` to rebuild styles
3. Clear browser cache (Ctrl+Shift+Delete)

## Customization Tips

### 1. Change Login/Signup Form Fields

Edit `utils/validationSchemas.js` and add new fields to schemas:

```javascript
export const signupValidationSchema = Yup.object().shape({
  // ... existing fields
  country: Yup.string().required('Country is required'),
  // ... new field
});
```

### 2. Customize Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      // ... more colors
    }
  }
}
```

### 3. Add More Auth Endpoints

Add to `services/authservice.js`:

```javascript
const authService = {
  // ... existing methods
  resetPassword: async (email) => {
    const response = await api.post('/auth/reset-password', { email });
    return response.data;
  }
};
```

## Production Deployment

### 1. Build for Production

```bash
npm run build
```

### 2. Update Environment Variables

Create `.env.production`:

```env
VITE_API_BASE_URL=https://your-production-api.com/api
```

### 3. Deploy to Hosting

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **Docker**: Create Dockerfile and push to registry

## Next Steps

1. ✅ Implement backend endpoints (see API Endpoints section)
2. ✅ Test authentication flow with real backend
3. ✅ Add more pages (Dashboard, Profile, etc.)
4. ✅ Implement expense tracking features
5. ✅ Deploy to production

## Support Resources

- **React Router Docs**: https://reactrouter.com/
- **Formik Docs**: https://formik.org/
- **Yup Docs**: https://github.com/jquense/yup
- **Axios Docs**: https://axios-http.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **Vite Docs**: https://vitejs.dev/

---

**Authentication System Version**: 1.0.0  
**Last Updated**: 2024  
**Framework**: React 19 + Vite  
**Styling**: Tailwind CSS 3
