import api from './Api';

const authService = {
  // Signup new user
  signup: async (userData) => {
    try {
      const response = await api.post('/signup', userData);
      const user = response.data?.data || response.data?.user;
      const token = response.data?.token;

      if (token) {
        localStorage.setItem('authToken', token);
      }
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }

      return { ...response.data, user };
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/login', credentials);
      const user = response.data?.data || response.data?.user;
      const token = response.data?.token;

      if (token) {
        localStorage.setItem('authToken', token);
      }
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }

      return { ...response.data, user };
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Get current user profile
  getCurrentUser: async () => {
    try {
      const response = await api.get('/me');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Update user profile
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/updateprofile', userData);
      const user = response.data?.data || response.data?.user;
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }
      return { ...response.data, user };
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  // Verify token exists
  verifyToken: async () => {
    try {
      const response = await api.get('/verify');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: error.message };
    }
  },

  // Get stored user from localStorage
  getStoredUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken') || !!localStorage.getItem('user');
  },
};

export default authService;