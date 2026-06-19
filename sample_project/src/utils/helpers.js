/**
 * Token Management Utilities
 */

export const tokenUtils = {
  /**
   * Get token from localStorage
   */
  getToken: () => {
    return localStorage.getItem('authToken');
  },

  /**
   * Set token in localStorage
   */
  setToken: (token) => {
    localStorage.setItem('authToken', token);
  },

  /**
   * Remove token from localStorage
   */
  removeToken: () => {
    localStorage.removeItem('authToken');
  },

  /**
   * Check if token exists
   */
  hasToken: () => {
    return !!localStorage.getItem('authToken');
  },

  /**
   * Decode JWT token (basic decoding - not for validation)
   */
  decodeToken: (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  },

  /**
   * Check if token is expired
   */
  isTokenExpired: (token) => {
    try {
      const decoded = tokenUtils.decodeToken(token);
      if (!decoded || !decoded.exp) {
        return true;
      }
      return decoded.exp * 1000 < Date.now();
    } catch (error) {
      return true;
    }
  },
};

/**
 * User Management Utilities
 */

export const userUtils = {
  /**
   * Get user from localStorage
   */
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  /**
   * Set user in localStorage
   */
  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  },

  /**
   * Remove user from localStorage
   */
  removeUser: () => {
    localStorage.removeItem('user');
  },

  /**
   * Update specific user field
   */
  updateUserField: (field, value) => {
    const user = userUtils.getUser();
    if (user) {
      user[field] = value;
      userUtils.setUser(user);
    }
  },

  /**
   * Get user full name
   */
  getFullName: () => {
    const user = userUtils.getUser();
    return user?.name || 'User';
  },

  /**
   * Get user email
   */
  getEmail: () => {
    const user = userUtils.getUser();
    return user?.email || '';
  },

  /**
   * Get user username
   */
  getUsername: () => {
    const user = userUtils.getUser();
    return user?.username || '';
  },
};

/**
 * LocalStorage Utilities
 */

export const storageUtils = {
  /**
   * Clear all auth-related data
   */
  clearAuthData: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  /**
   * Clear all application data
   */
  clearAllData: () => {
    localStorage.clear();
  },

  /**
   * Get all auth data
   */
  getAuthData: () => {
    return {
      token: localStorage.getItem('authToken'),
      user: userUtils.getUser(),
    };
  },
};

/**
 * Form Utilities
 */

export const formUtils = {
  /**
   * Format phone number
   */
  formatPhoneNumber: (phone) => {
    return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  },

  /**
   * Format date to YYYY-MM-DD
   */
  formatDate: (date) => {
    if (!date) return '';
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  },

  /**
   * Validate email
   */
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate phone number
   */
  isValidPhone: (phone) => {
    return /^[0-9]{10}$/.test(phone.replace(/\D/g, ''));
  },

  /**
   * Validate password strength
   */
  isStrongPassword: (password) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password
    );
  },

  /**
   * Generate password strength message
   */
  getPasswordStrengthMessage: (password) => {
    if (!password) return '';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[a-z]/.test(password)) return 'Add lowercase letters';
    if (!/[A-Z]/.test(password)) return 'Add uppercase letters';
    if (!/\d/.test(password)) return 'Add numbers';
    if (!/[@$!%*?&]/.test(password)) return 'Add special characters (@$!%*?&)';
    return 'Strong password';
  },
};

/**
 * API Utilities
 */

export const apiUtils = {
  /**
   * Format API error message
   */
  getErrorMessage: (error) => {
    if (typeof error === 'string') {
      return error;
    }
    if (error?.response?.data?.message) {
      return error.response.data.message;
    }
    if (error?.message) {
      return error.message;
    }
    return 'An unexpected error occurred';
  },

  /**
   * Check if error is network error
   */
  isNetworkError: (error) => {
    return !error?.response && error?.message !== 'canceled';
  },

  /**
   * Check if error is authentication error
   */
  isAuthError: (error) => {
    return error?.response?.status === 401;
  },

  /**
   * Check if error is validation error
   */
  isValidationError: (error) => {
    return error?.response?.status === 422 || error?.response?.status === 400;
  },

  /**
   * Get validation errors
   */
  getValidationErrors: (error) => {
    if (error?.response?.data?.errors) {
      return error.response.data.errors;
    }
    return {};
  },
};
