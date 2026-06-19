# Authentication System - Developer Quick Reference

## 🚀 Start Development

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update API URL in .env
# VITE_API_BASE_URL=http://localhost:5000/api

# Start development server
npm run dev
```

## 📍 Important Routes

| Route | Component | Protected | Purpose |
|-------|-----------|-----------|---------|
| `/auth/login` | Login | ❌ | User login page |
| `/auth/signup` | Signup | ❌ | User registration page |
| `/dashboard` | Dashboard | ✅ | Main dashboard (protected) |
| `/profile` | Profile | ✅ | User profile (protected) |

## 🔧 Common Code Snippets

### Using Auth Context in Components

```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, loading, error, login, logout } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      {isAuthenticated && <p>Welcome, {user.name}</p>}
      {error && <p>Error: {error}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Protecting a Route

```javascript
import ProtectedRoute from './router/ProtectedRoute';
import Dashboard from './pages/dashboard/Dashboard';

<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

### Making Authenticated API Calls

```javascript
import authService from '../services/authservice';

// No need to attach token - it's automatic!
const response = await authService.getCurrentUser();
```

### Form Validation Example

```javascript
import { useFormik } from 'formik';
import { loginValidationSchema } from '../utils/validationSchemas';

const formik = useFormik({
  initialValues: { username: '', password: '' },
  validationSchema: loginValidationSchema,
  onSubmit: async (values) => {
    // Handle submission
  },
});

// In JSX:
<input
  name="username"
  value={formik.values.username}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
/>
{formik.touched.username && formik.errors.username && (
  <p>{formik.errors.username}</p>
)}
```

### Using Utility Helpers

```javascript
import { tokenUtils, userUtils, formUtils } from '../utils/helpers';

// Token management
const token = tokenUtils.getToken();
tokenUtils.removeToken();
const isExpired = tokenUtils.isTokenExpired(token);

// User management
const user = userUtils.getUser();
const fullName = userUtils.getFullName();
userUtils.updateUserField('name', 'New Name');

// Form validation
const isValid = formUtils.isValidEmail(email);
const isStrong = formUtils.isStrongPassword(password);
const strength = formUtils.getPasswordStrengthMessage(password);
```

## 📋 File Quick Reference

| File | Key Exports | Use For |
|------|-------------|---------|
| `AuthContext.jsx` | `AuthProvider`, `useAuth()` | Global auth state |
| `authservice.js` | `authService.login()`, `.signup()`, etc | API calls |
| `Api.js` | `api` (axios instance) | HTTP requests |
| `ProtectedRoute.jsx` | `ProtectedRoute` | Route protection |
| `helpers.js` | `tokenUtils`, `userUtils`, `formUtils` | Utility functions |
| `validationSchemas.js` | `signupValidationSchema`, `loginValidationSchema` | Form validation |
| `useAuthHooks.js` | `useRequireAuth()`, `useRequireNoAuth()` | Auth hooks |

## 🐛 Debugging Tips

### Check if User is Authenticated
```javascript
const { isAuthenticated } = useAuth();
console.log('Authenticated:', isAuthenticated);
```

### Check Token in Storage
```javascript
console.log('Token:', localStorage.getItem('authToken'));
console.log('User:', localStorage.getItem('user'));
```

### Check Auth Errors
```javascript
const { error } = useAuth();
console.log('Auth Error:', error);
```

### Monitor API Calls
Open DevTools → Network tab and check requests for:
- Authorization header present
- Token format: `Bearer <token>`
- Response status code

## 🎯 Common Issues & Fixes

### Issue: "Redirect loop" between login and dashboard
**Fix**: Check if token is being stored properly:
```javascript
console.log(localStorage.getItem('authToken'));
```

### Issue: Token not being sent to API
**Fix**: Verify Axios interceptor in `Api.js` and check header:
```javascript
// In DevTools Network tab, check Authorization header
```

### Issue: Form errors not showing
**Fix**: Ensure field has been touched:
```javascript
<input onBlur={formik.handleBlur} />
```

### Issue: Styles not loading (Tailwind)
**Fix**: 
1. Check `@tailwind` directives in `index.css`
2. Clear browser cache
3. Restart dev server: `npm run dev`

### Issue: CORS error from API
**Fix**: Backend must have CORS enabled:
```javascript
// In backend server.js
app.use(cors());
```

## ✅ Testing Common Flows

### Test Signup Flow
1. Go to `/auth/signup`
2. Fill all fields with valid data
3. Should see success message
4. Should redirect to `/dashboard`

### Test Login Flow
1. Go to `/auth/login`
2. Enter username and password
3. Click "Sign In"
4. Should redirect to `/dashboard`

### Test Session Persistence
1. Login successfully
2. Refresh page (Ctrl+R)
3. Should remain logged in

### Test Protected Routes
1. Logout or clear localStorage
2. Try to access `/dashboard`
3. Should redirect to `/auth/login`

### Test Logout
1. Click logout button
2. Should redirect to `/auth/login`
3. localStorage should be cleared

## 🔑 API Integration Checklist

Before testing, ensure backend has:

- [ ] `/api/auth/signup` endpoint
- [ ] `/api/auth/login` endpoint
- [ ] `/api/auth/me` endpoint (protected)
- [ ] `/api/auth/verify` endpoint (protected)
- [ ] `/api/auth/updateprofile` endpoint (protected)
- [ ] CORS enabled
- [ ] JWT token generation
- [ ] Password hashing (bcrypt)
- [ ] Input validation

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```
Output goes to `dist/` folder

### Preview Build Locally
```bash
npm run preview
```

### Deploy Commands
```bash
# Vercel
vercel deploy

# Netlify
netlify deploy

# GitHub Pages
npm run build
git add dist/
git commit -m "Build"
git push
```

## 🎨 Customization Quick Reference

### Change API Base URL
Edit `.env`:
```env
VITE_API_BASE_URL=http://your-api.com/api
```

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#your-color',
}
```

### Change Validation Rules
Edit `utils/validationSchemas.js`

### Add Form Fields
1. Add to schema
2. Add to component JSX
3. Add to API payload
4. Update backend validation

### Change Loading Message
Search and replace in components or create constant

## 📚 Documentation Links

- [Full Authentication Docs](./AUTHENTICATION_SYSTEM.md)
- [Setup Guide](./SETUP_GUIDE.md)
- [Backend Setup](./BACKEND_SETUP.md)
- [Project Summary](./PROJECT_SUMMARY.md)

## 🚨 Emergency Fixes

### Clear All Auth Data
```javascript
// In browser console
localStorage.clear();
location.reload();
```

### Reset to Initial State
1. Delete `node_modules/`
2. Delete `package-lock.json`
3. Run `npm install`
4. Run `npm run dev`

### Force Logout
```javascript
// In browser console
localStorage.removeItem('authToken');
localStorage.removeItem('user');
window.location.href = '/auth/login';
```

## 💡 Pro Tips

1. **Use React DevTools** - Check component state
2. **Use Redux DevTools** - Monitor state changes
3. **Use Network Tab** - Monitor API calls
4. **Use Console** - Log errors and debug
5. **Use Lighthouse** - Check performance
6. **Use Accessibility Inspector** - Check a11y

## 📞 Support Resources

- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- Formik Docs: https://formik.org
- Yup Docs: https://github.com/jquense/yup
- Axios Docs: https://axios-http.com
- Tailwind Docs: https://tailwindcss.com

## 🎯 Next Learning Steps

After mastering this system:
1. Learn state management (Redux/Zustand)
2. Learn testing (Jest/Vitest)
3. Learn E2E testing (Cypress/Playwright)
4. Learn performance optimization
5. Learn advanced React patterns
6. Learn TypeScript
7. Learn GraphQL
8. Learn full-stack development

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Framework**: React 19 + Vite
