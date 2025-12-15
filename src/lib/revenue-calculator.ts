import { REVENUE_CONFIG } from './constants';
import type { RevenueEstimate, Location } from '../types';

export interface RevenueCalculationInput {
  from: Location;
  to: Location;
  stops: Location[];
  pricePerSeat: number;
  totalSeats: number;
  acceptPackages: boolean;
  departureDate: string;
  departureTime: string;
  demandLevel: 'low' | 'medium' | 'high';
}

// Pure function for revenue calculation - testable and predictable
export const calculateRevenue = (input: RevenueCalculationInput): RevenueEstimate => {
  const {
    from,
    to,
    stops,
    pricePerSeat,
    totalSeats,
    acceptPackages,
    departureDate,
    departureTime,
    demandLevel,
  } = input;

  // Calculate base distance
  const distance = calculateDistance(from, to) + calculateStopsDistance(stops);
  
  // Calculate passenger revenue
  const demandMultiplier = REVENUE_CONFIG.DEMAND_MULTIPLIERS[demandLevel];
  const basePassengerRevenue = pricePerSeat * totalSeats * demandMultiplier;
  
  // Calculate peak hour multiplier
  const isPeakHour = checkPeakHour(departureTime);
  const peakMultiplier = isPeakHour ? REVENUE_CONFIG.PEAK_MULTIPLIER : 1.0;
  
  const passengerRevenue = Math.round(basePassengerRevenue * peakMultiplier);
  
  // Calculate package revenue
  const packageRevenue = acceptPackages 
    ? Math.round(distance * REVENUE_CONFIG.PACKAGE_RATE_PER_KM)
    : 0;
  
  // Calculate extra stops fee
  const extraStopsFee = stops.length * REVENUE_CONFIG.EXTRA_STOP_FEE;
  
  // Calculate peak bonus (additional to base calculation)
  const peakBonus = isPeakHour 
    ? Math.round((passengerRevenue + packageRevenue) * 0.2)
    : 0;
  
  const total = passengerRevenue + packageRevenue + extraStopsFee + peakBonus;
  
  // Calculate confidence based on various factors
  const confidence = calculateConfidence({
    demandLevel,
    isPeakHour,
    distance,
    hasPackages: acceptPackages,
  });

  return {
    passengerRevenue,
    packageRevenue: packageRevenue + extraStopsFee,
    peakBonus,
    total,
    confidence,
  };
};

// Calculate distance between two points (Haversine formula)
export const calculateDistance = (from: Location, to: Location): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(to.lat - from.lat);
  const dLon = toRadians(to.lng - from.lng);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Calculate total distance for stops
const calculateStopsDistance = (stops: Location[]): number => {
  if (stops.length === 0) return 0;
  
  let totalDistance = 0;
  for (let i = 0; i < stops.length - 1; i++) {
    totalDistance += calculateDistance(stops[i], stops[i + 1]);
  }
  return totalDistance;
};

// Check if time falls within peak hours
export const checkPeakHour = (time: string): boolean => {
  const hour = parseInt(time.split(':')[0]);
  return REVENUE_CONFIG.PEAK_HOURS.some(
    peak => hour >= peak.start && hour < peak.end
  );
};

// Calculate confidence score (0-100)
const calculateConfidence = (factors: {
  demandLevel: 'low' | 'medium' | 'high';
  isPeakHour: boolean;
  distance: number;
  hasPackages: boolean;
}): number => {
  let confidence = 70; // Base confidence
  
  // Demand level impact
  if (factors.demandLevel === 'high') confidence += 15;
  else if (factors.demandLevel === 'low') confidence -= 10;
  
  // Peak hour impact
  if (factors.isPeakHour) confidence += 10;
  
  // Distance impact (optimal range 10-50km)
  if (factors.distance >= 10 && factors.distance <= 50) confidence += 5;
  else if (factors.distance > 100) confidence -= 10;
  
  // Package delivery impact
  if (factors.hasPackages) confidence += 5;
  
  return Math.max(60, Math.min(95, confidence));
};

// Utility function to convert degrees to radians
const toRadians = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};

// Get suggested price based on distance and demand
export const getSuggestedPrice = (
  distance: number,
  demandLevel: 'low' | 'medium' | 'high' = 'medium'
): number => {
  const baseRate = 0.8; // AED per km
  const demandMultiplier = REVENUE_CONFIG.DEMAND_MULTIPLIERS[demandLevel];
  const minPrice = 15; // Minimum price
  
  const calculatedPrice = distance * baseRate * demandMultiplier;
  return Math.max(minPrice, Math.round(calculatedPrice));
};

// Calculate insurance fee
export const calculateInsuranceFee = (packageValue: number): number => {
  return Math.ceil(packageValue * REVENUE_CONFIG.INSURANCE_RATE);
};

// Get peak hours for display
export const getPeakHoursDisplay = (): string => {
  return REVENUE_CONFIG.PEAK_HOURS
    .map(peak => `${peak.start}:00-${peak.end}:00`)
    .join(', ');
};