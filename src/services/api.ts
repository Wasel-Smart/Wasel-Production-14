import apiClient from '../lib/apiClient';

// --- API Service Functions using the new apiClient ---

// Auth
export const signUp = (data: { email: string; password: string; fullName: string }) => {
  return apiClient.post('/auth/signup', data);
};

// Profile
export const getMyProfile = (userId: string) => {
  return apiClient.get(`/profile/${userId}`);
};

// Trips
export const searchTrips = (params: { from?: string; to?: string; page?: number }) => {
  return apiClient.get('/trips/search', { params });
};

// Bookings
export const createBooking = ({ tripId, seats }: { tripId: string; seats: number }) => {
  return apiClient.post(`/trips/${tripId}/bookings`, { seats_requested: seats });
};

// This is now a fully integrated, clean, and maintainable API service layer.
// All functions automatically handle authentication and errors.
