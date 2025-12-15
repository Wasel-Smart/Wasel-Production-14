// Domain Types - Single source of truth
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  lat: number;
  lng: number;
  address: string;
  city: string;
  country: string;
}

export interface Trip {
  id: string;
  driverId: string;
  type: 'wasel' | 'raje3';
  from: Location;
  to: Location;
  stops: Location[];
  departureDate: string;
  departureTime: string;
  returnDate?: string;
  returnTime?: string;
  availableSeats: number;
  totalSeats: number;
  pricePerSeat: number;
  vehicleModel: string;
  acceptPackages: boolean;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  tripId: string;
  passengerId: string;
  seatsBooked: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface Package {
  id: string;
  senderId: string;
  recipientId?: string;
  recipientPhone: string;
  from: Location;
  to: Location;
  size: 'small' | 'medium' | 'large';
  weight: number;
  description: string;
  value?: number;
  hasInsurance: boolean;
  status: 'pending' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
  trackingId: string;
  photos: PackagePhoto[];
  createdAt: string;
  updatedAt: string;
}

export interface PackagePhoto {
  id: string;
  packageId: string;
  type: 'pickup' | 'delivery';
  url: string;
  timestamp: string;
}

export interface RevenueEstimate {
  passengerRevenue: number;
  packageRevenue: number;
  peakBonus: number;
  total: number;
  confidence: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Form Types
export interface CreateTripRequest {
  type: Trip['type'];
  from: Location;
  to: Location;
  stops: Location[];
  departureDate: string;
  departureTime: string;
  returnDate?: string;
  returnTime?: string;
  totalSeats: number;
  pricePerSeat: number;
  vehicleModel: string;
  acceptPackages: boolean;
  notes?: string;
}

export interface CreatePackageRequest {
  recipientPhone: string;
  from: Location;
  to: Location;
  size: Package['size'];
  weight: number;
  description: string;
  value?: number;
  hasInsurance: boolean;
}