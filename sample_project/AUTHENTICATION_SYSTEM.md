# MERN Expense Tracker - Authentication System Documentation

## Overview

This is a complete, production-ready authentication system built for the MERN Expense Tracker application using React, Vite, React Router, Formik, Yup, and Tailwind CSS.

## Features

- ✅ User Registration (Signup)
- ✅ User Login with session persistence
- ✅ Protected Routes
- ✅ Automatic token refresh on app load
- ✅ Axios Interceptors for automatic token attachment
- ✅ Centralized Auth Context
- ✅ Form validation with Formik and Yup
- ✅ Responsive UI with Tailwind CSS
- ✅ Error handling and success messages
- ✅ Loading states
- ✅ Token expiration handling

## Folder Structure

```
src/
├── auth/                    # Authentication pages
│   ├── login.jsx           # Login page component
│   └── signup.jsx          # Signup page component
├── context/
│   └── AuthContext.jsx     # Auth Context provider & hook
├── hooks/
│   └── useAuthHooks.js     # Custom auth-related hooks
├── router/
│   ├── Router.jsx          # Route configuration
│   └── ProtectedRoute.jsx  # Protected route wrapper
├── services/
│   ├── Api.js              # Axios instance with interceptors
│   ├── authservice.js      # Auth API service
│   ├── categoryService.js
│   └── transactionService.js
├── utils/
│   ├── validationSchemas.js # Formik/Yup validation schemas
│   ├── helpers.js          # Utility functions
│   └── ErrorBoundary.jsx   # Error boundary component
├── pages/
│   ├── dashboard/
│   │   └── Dashboard.jsx   # Protected dashboard page
│   └── profile/
│       └── Profile.jsx     # Protected profile page
├── layout/
│   └── Layout.jsx          # Main layout component
├── main.jsx                # App entry point
├── index.css               # Global styles with Tailwind
└── App.jsx
```

## Core Components

### 1. Auth Context (`context/AuthContext.jsx`)

Manages global authentication state and provides auth methods.

```javascript
import { useAuth } from '../context/AuthContext';

const Component = () => {
  const { 
    user,                 // Current user object
    isAuthenticated,      // Boolean flag
    loading,              // Loading state
    error,                // Error message
    login,                // Login function
    signup,               // Signup function
    logout,               // Logout function
    updateProfile,        // Update profile function
    clearError            // Clear error state
  } = useAuth();
};
```

### 2. Axios Instance (`services/Api.js`)

Automatically handles:
- Token attachment to all requests
- Authorization header formatting
- Token expiration handling (redirects to login)

```javascript
// All requests automatically include:
// Authorization: Bearer TOKEN
```

### 3. Auth Service (`services/authservice.js`)

Provides API methods for authentication:

```javascript
import authService from '../services/authservice';

// Login
await authService.login({ username: 'user', password: 'pass' });

// Signup
await authService.signup({
  name: 'John Doe',
  dob: '1990-01-01',
  phone: '1234567890',
  email: 'john@example.com',
  username: 'johndoe',
  password: 'Password123!'
});

// Update Profile
await authService.updateProfile(userData);

// Logout
authService.logout();

// Get Current User
await authService.getCurrentUser();

// Verify Token
await authService.verifyToken();
```

### 4. Protected Route (`router/ProtectedRoute.jsx`)

Wraps routes that require authentication.

```javascript
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

Features:
- Checks authentication status
- Shows loading spinner while checking
- Redirects to login if not authenticated

### 5. Validation Schemas (`utils/validationSchemas.js`)

Yup validation schemas for all forms:

- **Signup**: Name, DOB, Phone, Email, Username, Password, Confirm Password
- **Login**: Username, Password
- **Profile Update**: Name, DOB, Phone, Email, Username

## Environment Setup

### 1. Create `.env` file

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Expense Tracker
VITE_APP_VERSION=1.0.0
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

## API Endpoints Required

Your backend should implement these endpoints:

### Authentication Endpoints

```
POST /api/auth/signup
- Body: { name, dob, phone, email, username, password }
- Response: { token, user: { id, name, email, username } }

POST /api/auth/login
- Body: { username, password }
- Response: { token, user: { id, name, email, username } }

GET /api/auth/me
- Headers: Authorization: Bearer TOKEN
- Response: { user: { id, name, email, username, dob, phone } }

PUT /api/auth/updateprofile
- Headers: Authorization: Bearer TOKEN
- Body: { name, dob, phone, email, username }
- Response: { user: {...} }

GET /api/auth/verify
- Headers: Authorization: Bearer TOKEN
- Response: { valid: true/false }
```

## Usage Examples

### Using Auth Context in Components

```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Please login first</div>;
  }

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Protecting Routes

```javascript
import ProtectedRoute from './router/ProtectedRoute';

<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

### Logging In

```javascript
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';

function LoginForm() {
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    try {
      await login(credentials);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    // Form JSX
  );
}
```

### Using Utility Helpers

```javascript
import { tokenUtils, userUtils, formUtils } from '../utils/helpers';

// Token utilities
tokenUtils.getToken();
tokenUtils.setToken(token);
tokenUtils.removeToken();
tokenUtils.isTokenExpired(token);

// User utilities
userUtils.getUser();
userUtils.getFullName();
userUtils.getEmail();

// Form utilities
formUtils.isValidEmail(email);
formUtils.isValidPhone(phone);
formUtils.isStrongPassword(password);
```

## Form Validation

### Signup Validation

- **Name**: Required, minimum 2 characters
- **DOB**: Required, cannot be in future
- **Phone**: Required, exactly 10 digits
- **Email**: Required, valid email format
- **Username**: Required, 3-20 characters, alphanumeric and underscore only
- **Password**: Required, minimum 8 characters, must contain:
  - Uppercase letter
  - Lowercase letter
  - Number
  - Special character (@$!%*?&)
- **Confirm Password**: Must match password

### Login Validation

- **Username**: Required
- **Password**: Required

## Security Features

1. **Token Management**
   - Token stored in localStorage
   - Automatic token attachment to all requests
   - Token validation on app load
   - Automatic logout on token expiration (401 errors)

2. **Password Security**
   - Strong password requirements enforced
   - Passwords never stored in state (only in localStorage after login)
   - Show/hide password toggle

3. **XSS Protection**
   - Uses React's built-in XSS protection
   - Never directly manipulate DOM with user input

4. **Error Boundary**
   - Catches and handles React errors
   - Prevents entire app from crashing

## Customization

### Change API Base URL

Edit `.env`:
```env
VITE_API_BASE_URL=http://your-api.com/api
```

### Customize Validation Rules

Edit `utils/validationSchemas.js`:
```javascript
const customSchema = Yup.object().shape({
  // Your custom validation rules
});
```

### Customize Styling

Edit `tailwind.config.js` to customize Tailwind configuration.

## Troubleshooting

### Token Not Being Sent to API

Check:
1. Token is being stored in localStorage with key `authToken`
2. Axios interceptor is properly configured in `services/Api.js`
3. API endpoint expects `Authorization: Bearer TOKEN` header

### Auto-redirect to Login Not Working

Check:
1. Protected routes are wrapped with `<ProtectedRoute>`
2. Auth context is wrapping the entire app in `main.jsx`
3. App initializes auth on load (checks for existing token)

### Validation Errors Not Showing

Check:
1. Formik is properly configured with validation schema
2. Field has been touched (via onBlur)
3. Error messages are displayed in JSX

### Logout Not Working

Check:
1. `logout()` function from `useAuth()` is being called
2. Token and user are being cleared from localStorage
3. User is redirected to login page after logout

## Performance Optimization

1. **Code Splitting**: Lazy load auth pages
2. **Memoization**: Use `useCallback` for context functions
3. **Token Caching**: Token validation happens only once on app load
4. **Tailwind Purging**: Build process automatically removes unused styles

## Production Checklist

- [ ] Environment variables configured in `.env`
- [ ] API base URL points to production backend
- [ ] HTTPS is enabled
- [ ] Error handling implemented
- [ ] Loading states visible to users
- [ ] Success/error messages displayed
- [ ] Logout functionality working
- [ ] Protected routes protecting sensitive pages
- [ ] Token expiration properly handled
- [ ] No console errors in production build

## Support

For issues or questions, refer to:
- React Documentation: https://react.dev
- React Router: https://reactrouter.com
- Formik: https://formik.org
- Yup: https://github.com/jquense/yup
- Axios: https://axios-http.com
- Tailwind CSS: https://tailwindcss.com
