import React, { useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate, Link } from 'react-router';
import { loginValidationSchema } from '../utils/validationSchemas';
import { useAuth } from '../context/AuthContext';
import './login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: loginValidationSchema,
    onSubmit: async (values) => {
      try {
        setApiError(null);
        setSuccessMessage(null);
        clearError();

        await login(values);
        setSuccessMessage('Login successful! Redirecting...');

        // Redirect to dashboard after 1.5 seconds
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } catch (err) {
        setApiError(err.message || 'Login failed. Please try again.');
      }
    },
  });

  return (
    <div className="container">
      <div className="login-box">
        <h1>Login</h1>
        <p>Please sign in to access your dashboard.</p>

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

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="switch-text">
          Don't have an account? <Link to="/auth/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;