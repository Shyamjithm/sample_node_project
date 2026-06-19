import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import user from '../models/usermodels.js';
import category from '../models/categoryModel.js';

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET || 'default_jwt_secret';
  const expiresIn = process.env.JWT_EXPIRE || '7d';
  return jwt.sign({ id: userId }, secret, { expiresIn });
};

const sanitizeUser = (userDoc) => {
  if (!userDoc) return null;
  const { password, __v, ...userData } = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  return userData;
};

export const signup = async (req, res) => {
  try {
    const { name, dob, phone, email, username, password } = req.body;

    if (!name || !dob || !phone || !email || !username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter all fields',
      });
    }

    const existingUser = await user.findOne({ $or: [{ email }, { username }, { phone }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await user.create({
      name,
      dob,
      phone,
      email,
      username,
      password: hashedPassword,
    });

    await category.create([
      { user_id: newUser._id, name: 'Food', type: 'Expense' },
      { user_id: newUser._id, name: 'Transport', type: 'Expense' },
      { user_id: newUser._id, name: 'Utilities', type: 'Expense' },
      { user_id: newUser._id, name: 'Entertainment', type: 'Expense' },
      { user_id: newUser._id, name: 'Others', type: 'Expense' },
    ]);

    const token = generateToken(newUser._id);
    const safeUser = sanitizeUser(newUser);

    res.status(201).json({
      success: true,
      message: 'Successful signup',
      token,
      data: safeUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide username and password',
      });
    }

    const existingUser = await user.findOne({ username });
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const token = generateToken(existingUser._id);
    const safeUser = sanitizeUser(existingUser);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      data: safeUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyToken = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET || 'default_jwt_secret';

    jwt.verify(token, secret, (err, decoded) => {
      if (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
      }
      res.status(200).json({ success: true, message: 'Token valid', data: { id: decoded.id } });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET || 'default_jwt_secret';

    jwt.verify(token, secret, async (err, decoded) => {
      if (err) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
      }
      const currentUser = await user.findById(decoded.id);
      if (!currentUser) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      res.status(200).json({ success: true, data: sanitizeUser(currentUser) });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { email, name, dob, phone, username, password } = req.body;
    const updatedFields = { name, dob, phone, username };
    if (password) {
      updatedFields.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await user.findOneAndUpdate(
      { email },
      updatedFields,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: sanitizeUser(updatedUser),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
