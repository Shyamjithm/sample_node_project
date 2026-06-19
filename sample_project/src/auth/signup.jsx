import React, { useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate, Link } from 'react-router';
import { signupValidationSchema } from '../utils/validationSchemas';
import { useAuth } from '../context/AuthContext';
import './login.css';

const Signup = () => {
  const navigate = useNavigate();
  const { signup, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const formik = useFormik({
    initialValues: {
      name: '',
      dob: '',
      phone: '',
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: signupValidationSchema,
    onSubmit: async (values) => {
      try {
        setApiError(null);
        setSuccessMessage(null);
        clearError();

        const { confirmPassword, ...signupData } = values;
        await signup(signupData);
        setSuccessMessage('Account created successfully! Redirecting to dashboard...');

        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } catch (err) {
        setApiError(err.message || 'Signup failed. Please try again.');
      }
    },
  });

  return (
    <div className="container">
      <div className="login-box">
        <h1>Sign Up</h1>
        <p>Create your account to manage your expenses.</p>

        {(apiError || error) && (
          <div className="alert alert-error">
            {apiError || error}
          </div>
        )}
        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        <form onSubmit={formik.handleSubmit}>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Full Name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.name && formik.errors.name && (
            <p className="input-error">{formik.errors.name}</p>
          )}

          <input
            type="date"
            id="dob"
            name="dob"
            value={formik.values.dob}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.dob && formik.errors.dob && (
            <p className="input-error">{formik.errors.dob}</p>
          )}

          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Phone Number"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.phone && formik.errors.phone && (
            <p className="input-error">{formik.errors.phone}</p>
          )}

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="input-error">{formik.errors.email}</p>
          )}

          <input
            type="text"
            id="username"
            name="username"
            placeholder="Username"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.username && formik.errors.username && (
            <p className="input-error">{formik.errors.username}</p>
          )}

          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="input-error">{formik.errors.password}</p>
          )}

          <div className="toggle-password">
            <label>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                disabled={loading}
              />
              Show password
            </label>
          </div>

          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            disabled={loading}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <p className="input-error">{formik.errors.confirmPassword}</p>
          )}

          <div className="toggle-password">
            <label>
              <input
                type="checkbox"
                checked={showConfirmPassword}
                onChange={() => setShowConfirmPassword(!showConfirmPassword)}
                disabled={loading}
              />
              Show confirm password
            </label>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/auth/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

