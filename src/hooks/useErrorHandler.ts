import { useCallback } from 'react';
import { toast } from 'sonner@2.0.3';
import { ERROR_CODES, ERROR_MESSAGES } from '../lib/constants';
import type { ApiError } from '../types';

// Centralized error handling hook
export const useErrorHandler = () => {
  const handleError = useCallback((error: ApiError | Error | unknown) => {
    let message = ERROR_MESSAGES.SERVER_ERROR;
    let shouldLog = true;

    if (error && typeof error === 'object' && 'code' in error) {
      const apiError = error as ApiError;
      
      switch (apiError.code) {
        case ERROR_CODES.VALIDATION_ERROR:
          message = apiError.message || ERROR_MESSAGES.REQUIRED_FIELDS;
          shouldLog = false; // Don't log validation errors
          break;
        case ERROR_CODES.AUTHENTICATION_ERROR:
          message = ERROR_MESSAGES.UNAUTHORIZED;
          // Redirect to login could be handled here
          break;
        case ERROR_CODES.NETWORK_ERROR:
          message = ERROR_MESSAGES.NETWORK_ERROR;
          break;
        case ERROR_CODES.RATE_LIMIT_ERROR:
          message = 'Too many requests. Please wait a moment.';
          break;
        default:
          message = apiError.message || ERROR_MESSAGES.SERVER_ERROR;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    // Show user-friendly error
    toast.error(message);

    // Log error for debugging (only in development or for server errors)
    if (shouldLog && (process.env.NODE_ENV === 'development' || message === ERROR_MESSAGES.SERVER_ERROR)) {
      console.error('Error occurred:', error);
    }

    return message;
  }, []);

  const handleAsyncError = useCallback(async <T>(
    asyncFn: () => Promise<T>,
    fallbackValue?: T
  ): Promise<T | undefined> => {
    try {
      return await asyncFn();
    } catch (error) {
      handleError(error);
      return fallbackValue;
    }
  }, [handleError]);

  return {
    handleError,
    handleAsyncError,
  };
};