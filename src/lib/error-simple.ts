import { toast } from 'sonner@2.0.3';

// Simplified error handling
export const handleError = (error: any, fallbackMessage = 'Something went wrong') => {
  const message = error?.message || error?.error?.message || fallbackMessage;
  
  // Show user-friendly error
  toast.error(message);
  
  // Log in development
  if (import.meta.env.DEV) {
    console.error('Error:', error);
  }
  
  return message;
};

// Simple async error wrapper
export const withErrorHandling = async <T>(
  asyncFn: () => Promise<T>,
  errorMessage?: string
): Promise<T | null> => {
  try {
    return await asyncFn();
  } catch (error) {
    handleError(error, errorMessage);
    return null;
  }
};