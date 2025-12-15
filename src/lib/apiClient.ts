import axios from 'axios';
import { supabase } from '../utils/supabase/client';

// Get the Supabase Function URL from environment variables
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:54321/functions/v1/make-server-0b1f4071/api';

const apiClient = axios.create({
  baseURL: API_URL,
});

// Interceptor to add the auth token to every request
apiClient.interceptors.request.use(
  async (config) => {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor to handle responses
apiClient.interceptors.response.use(
  (response) => response.data, // Return data directly
  (error) => {
    // Extract the specific error message from the backend
    const errorMessage = error.response?.data?.error || error.message || "An unknown error occurred";
    return Promise.reject(new Error(errorMessage));
  }
);

export default apiClient;
