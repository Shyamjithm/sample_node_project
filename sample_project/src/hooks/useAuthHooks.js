import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

/**
 * Custom hook to check authentication and redirect if not authenticated
 */
export const useRequireAuth = () => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/auth/login');
    }
  }, [isAuthenticated, loading, navigate]);

  return { isAuthenticated, loading };
};

/**
 * Custom hook to check authentication and redirect if already authenticated
 */
export const useRequireNoAuth = () => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, loading, navigate]);

  return { isAuthenticated, loading };
};

/**
 * Custom hook for form handling with error management
 */
export const useFormError = () => {
  const handleError = (error) => {
    if (typeof error === 'string') {
      return error;
    }
    if (error?.message) {
      return error.message;
    }
    if (error?.data?.message) {
      return error.data.message;
    }
    return 'An error occurred. Please try again.';
  };

  return { handleError };
};
