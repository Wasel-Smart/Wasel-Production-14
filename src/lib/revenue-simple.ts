import { REVENUE_CONFIG } from './constants';

// Simplified revenue calculation
export const calculateRevenue = (params: {
  pricePerSeat: number;
  totalSeats: number;
  acceptPackages: boolean;
  distance: number;
  departureTime: string;
}) => {
  const { pricePerSeat, totalSeats, acceptPackages, distance, departureTime } = params;
  
  // Base passenger revenue
  const passengerRevenue = pricePerSeat * totalSeats;
  
  // Package revenue
  const packageRevenue = acceptPackages ? Math.round(distance * REVENUE_CONFIG.PACKAGE_RATE_PER_KM) : 0;
  
  // Peak hour bonus
  const hour = parseInt(departureTime.split(':')[0]);
  const isPeakHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
  const peakBonus = isPeakHour ? Math.round(passengerRevenue * 0.5) : 0;
  
  return {
    passengerRevenue,
    packageRevenue,
    peakBonus,
    total: passengerRevenue + packageRevenue + peakBonus,
  };
};

// Simple distance calculation (approximation)
export const calculateDistance = (from: string, to: string): number => {
  // Mock distance - in production use real geocoding
  const routes: Record<string, number> = {
    'dubai-abu dhabi': 150,
    'dubai-sharjah': 30,
    'abu dhabi-al ain': 160,
  };
  
  const key = `${from.toLowerCase()}-${to.toLowerCase()}`;
  return routes[key] || routes[`${to.toLowerCase()}-${from.toLowerCase()}`] || 25;
};

// Suggested pricing
export const getSuggestedPrice = (distance: number): number => {
  return Math.max(15, Math.round(distance * 0.8));
};