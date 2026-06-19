# Backend Authentication Implementation Guide

## Overview

This guide provides step-by-step instructions for implementing the authentication endpoints in your Express.js backend.

## Required Packages

Install these packages in your `SampleBackend`:

```bash
npm install express-validator jsonwebtoken bcrypt dotenv cors
```

## Environment Variables

Create `.env` file in `SampleBackend`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense_tracker
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

## User Model

Create `models/usermodels.js`:

```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  dob: {
    type: Date,
    required: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    match: /^[0-9]{10}$/
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /.+\@.+\..+/
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Method to get user without password
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

module.exports = mongoose.model('User', userSchema);
```

## Authentication Middleware

Create `middleware/auth.js`:

```javascript
const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"

    if (!token) {
      return res.status(401).json({ 
        message: 'No token provided' 
      });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ 
          message: 'Invalid or expired token' 
        });
      }
      req.user = decoded;
      next();
    });
  } catch (error) {
    res.status(401).json({ message: 'Authentication failed' });
  }
};

module.exports = authenticateToken;
```

## Validation Middleware

Create `middleware/validation.js`:

```javascript
const { body, validationResult } = require('express-validator');

const validateSignup = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters'),
  
  body('dob')
    .notEmpty()
    .withMessage('Date of birth is required')
    .isISO8601()
    .withMessage('Invalid date format'),
  
  body('phone')
    .matches(/^[0-9]{10}$/)
    .withMessage('Phone must be exactly 10 digits'),
  
  body('email')
    .isEmail()
    .withMessage('Invalid email address'),
  
  body('username')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage('Username must be 3-20 characters')
    .matches(/^[a-zA-Z0-9_]*$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage('Password must contain uppercase, lowercase, number, and special character')
];

const validateLogin = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: 'Validation failed',
      errors: errors.array() 
    });
  }
  next();
};

module.exports = {
  validateSignup,
  validateLogin,
  validateRequest
};
```

## Authentication Controller

Create `controllers/authController.js`:

```javascript
const User = require('../models/usermodels');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user._id, 
      username: user.username,
      email: user.email 
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// Signup
exports.signup = async (req, res) => {
  try {
    const { name, dob, phone, email, username, password } = req.body;

    // Check if user already exists
    let user = await User.findOne({ 
      $or: [{ email }, { username }, { phone }] 
    });
    
    if (user) {
      return res.status(400).json({ 
        message: 'User with this email, username, or phone already exists' 
      });
    }

    // Create new user
    user = new User({
      name,
      dob,
      phone,
      email,
      username,
      password
    });

    await user.save();

    // Generate token
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      message: 'Error during signup',
      error: error.message 
    });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user
    const user = await User.findOne({ username });
    
    if (!user) {
      return res.status(401).json({ 
        message: 'Invalid username or password' 
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: 'Invalid username or password' 
      });
    }

    // Generate token
    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: user.toJSON()
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: 'Error during login',
      error: error.message 
    });
  }
};

// Get current user
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    res.json({
      success: true,
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching user',
      error: error.message 
    });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, dob, phone, email, username } = req.body;
    
    // Check if new email/username already exists
    const existingUser = await User.findOne({
      $and: [
        {
          $or: [{ email }, { username }, { phone }]
        },
        {
          _id: { $ne: req.user.id }
        }
      ]
    });
    
    if (existingUser) {
      return res.status(400).json({ 
        message: 'Email, username, or phone already in use' 
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, dob, phone, email, username },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error updating profile',
      error: error.message 
    });
  }
};

// Verify token
exports.verifyToken = async (req, res) => {
  try {
    res.json({
      success: true,
      valid: true,
      user: req.user
    });
  } catch (error) {
    res.status(401).json({ 
      valid: false,
      message: 'Token verification failed'
    });
  }
};
```

## Routes

Create `router/authRoutes.js`:

```javascript
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticateToken = require('../middleware/auth');
const { 
  validateSignup, 
  validateLogin, 
  validateRequest 
} = require('../middleware/validation');

// Public routes
router.post('/signup', validateSignup, validateRequest, authController.signup);
router.post('/login', validateLogin, validateRequest, authController.login);

// Protected routes
router.get('/me', authenticateToken, authController.getCurrentUser);
router.put('/updateprofile', authenticateToken, authController.updateProfile);
router.get('/verify', authenticateToken, authController.verifyToken);

module.exports = router;
```

## Server Configuration

Update your `server.js`:

```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./router/authRoutes'));
app.use('/api/categories', require('./router/categoryRoutes')); // Existing routes
app.use('/api/transactions', require('./router/transactionRoutes')); // Existing routes
app.use('/api/users', require('./router/userRoutes')); // Existing routes

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong',
    error: process.env.NODE_ENV === 'development' ? err.message : ''
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Testing with Postman

### 1. Signup Request

```
POST http://localhost:5000/api/auth/signup

{
  "name": "John Doe",
  "dob": "1990-01-15",
  "phone": "1234567890",
  "email": "john@example.com",
  "username": "johndoe",
  "password": "Password123!"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

### 2. Login Request

```
POST http://localhost:5000/api/auth/login

{
  "username": "johndoe",
  "password": "Password123!"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

### 3. Protected Request (Get Current User)

```
GET http://localhost:5000/api/auth/me

Headers:
Authorization: Bearer <TOKEN_FROM_LOGIN>

Response:
{
  "success": true,
  "user": { ... }
}
```

## MongoDB Schema

The User collection structure:

```javascript
{
  _id: ObjectId,
  name: String,
  dob: Date,
  phone: String (unique),
  email: String (unique),
  username: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

## Security Best Practices

1. ✅ Use HTTPS in production
2. ✅ Store JWT_SECRET securely (use environment variables)
3. ✅ Hash passwords with bcrypt
4. ✅ Validate all inputs on backend
5. ✅ Use CORS carefully (restrict to frontend domain)
6. ✅ Set appropriate JWT expiration time
7. ✅ Rate limit authentication endpoints
8. ✅ Use HTTPS-only cookies if needed
9. ✅ Implement password reset functionality
10. ✅ Log authentication attempts

## Next Steps

1. Integrate this authentication system with existing routes
2. Add rate limiting to prevent brute force attacks
3. Implement email verification
4. Add password reset functionality
5. Set up refresh token mechanism
6. Add 2FA (two-factor authentication)
7. Monitor and log authentication events

---

**Version**: 1.0.0  
**Framework**: Express.js  
**Database**: MongoDB  
**Authentication**: JWT (JSON Web Tokens)
