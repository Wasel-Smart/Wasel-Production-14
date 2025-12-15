import { useQuery } from '@tanstack/react-query';
import apiClient from '../lib/apiClient';
import { useAuth } from '../contexts/AuthContext';

// This function in our API service layer will fetch the stats
const getDashboardStats = (userId: string) => {
  return apiClient.get(`/profile/${userId}/stats`);
};

export const useDashboardStats = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['dashboardStats', user?.id], // Unique key for this query
    queryFn: () => getDashboardStats(user!.id),
    enabled: !!user, // Only run the query if the user is logged in
    staleTime: 1000 * 60 * 5, // Cache the stats for 5 minutes
  });
};
