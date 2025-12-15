import { useQuery } from '@tanstack/react-query';
import { searchTrips } from '../services/api';

export const useSearchTrips = (params: { from?: string; to?: string; page?: number }) => {
  return useQuery({
    queryKey: ['trips', params], // The key uniquely identifies this query
    queryFn: () => searchTrips(params), // The function that fetches the data
    enabled: !!params.from && !!params.to, // Only run the query if from/to are provided
    staleTime: 1000 * 60 * 5, // Cache data for 5 minutes
  });
};
