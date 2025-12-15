import { VALIDATION_RULES, ERROR_MESSAGES } from './constants';
import type { CreateTripRequest, CreatePackageRequest, Location } from '../types';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// Email validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation (international format)
export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Location validation
export const validateLocation = (location: Partial<Location>): boolean => {
  return !!(
    location.lat &&
    location.lng &&
    location.address &&
    Math.abs(location.lat) <= 90 &&
    Math.abs(location.lng) <= 180
  );
};

// Trip validation
export const validateTrip = (trip: Partial<CreateTripRequest>): ValidationResult => {
  const errors: Record<string, string> = {};

  // Required fields
  if (!trip.from?.address) errors.from = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!trip.to?.address) errors.to = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!trip.departureDate) errors.departureDate = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!trip.departureTime) errors.departureTime = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!trip.vehicleModel) errors.vehicleModel = ERROR_MESSAGES.REQUIRED_FIELDS;

  // Validate locations
  if (trip.from && !validateLocation(trip.from)) {
    errors.from = 'Invalid pickup location';
  }
  if (trip.to && !validateLocation(trip.to)) {
    errors.to = 'Invalid destination location';
  }

  // Validate seats
  if (trip.totalSeats) {
    if (trip.totalSeats < VALIDATION_RULES.MIN_SEATS || trip.totalSeats > VALIDATION_RULES.MAX_SEATS) {
      errors.totalSeats = `Seats must be between ${VALIDATION_RULES.MIN_SEATS} and ${VALIDATION_RULES.MAX_SEATS}`;
    }
  }

  // Validate price
  if (trip.pricePerSeat) {
    if (trip.pricePerSeat < VALIDATION_RULES.MIN_PRICE || trip.pricePerSeat > VALIDATION_RULES.MAX_PRICE) {
      errors.pricePerSeat = `Price must be between ${VALIDATION_RULES.MIN_PRICE} and ${VALIDATION_RULES.MAX_PRICE} AED`;
    }
  }

  // Validate stops
  if (trip.stops && trip.stops.length > VALIDATION_RULES.MAX_STOPS) {
    errors.stops = `Maximum ${VALIDATION_RULES.MAX_STOPS} stops allowed`;
  }

  // Validate return trip dates
  if (trip.type === 'raje3') {
    if (!trip.returnDate) errors.returnDate = 'Return date is required for return trips';
    if (!trip.returnTime) errors.returnTime = 'Return time is required for return trips';
    
    if (trip.departureDate && trip.returnDate && new Date(trip.returnDate) < new Date(trip.departureDate)) {
      errors.returnDate = 'Return date must be after departure date';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Package validation
export const validatePackage = (pkg: Partial<CreatePackageRequest>): ValidationResult => {
  const errors: Record<string, string> = {};

  // Required fields
  if (!pkg.recipientPhone) errors.recipientPhone = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!pkg.from?.address) errors.from = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!pkg.to?.address) errors.to = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!pkg.description) errors.description = ERROR_MESSAGES.REQUIRED_FIELDS;
  if (!pkg.size) errors.size = ERROR_MESSAGES.REQUIRED_FIELDS;

  // Validate phone
  if (pkg.recipientPhone && !validatePhone(pkg.recipientPhone)) {
    errors.recipientPhone = ERROR_MESSAGES.INVALID_PHONE;
  }

  // Validate locations
  if (pkg.from && !validateLocation(pkg.from)) {
    errors.from = 'Invalid pickup location';
  }
  if (pkg.to && !validateLocation(pkg.to)) {
    errors.to = 'Invalid delivery location';
  }

  // Validate weight
  if (pkg.weight !== undefined) {
    if (pkg.weight < VALIDATION_RULES.MIN_PACKAGE_WEIGHT || pkg.weight > VALIDATION_RULES.MAX_PACKAGE_WEIGHT) {
      errors.weight = `Weight must be between ${VALIDATION_RULES.MIN_PACKAGE_WEIGHT} and ${VALIDATION_RULES.MAX_PACKAGE_WEIGHT} kg`;
    }
  }

  // Validate insurance value
  if (pkg.hasInsurance && pkg.value) {
    if (pkg.value > VALIDATION_RULES.MAX_INSURANCE_VALUE) {
      errors.value = `Insurance value cannot exceed ${VALIDATION_RULES.MAX_INSURANCE_VALUE} AED`;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Sanitize input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .trim()
    .substring(0, 1000); // Limit length
};

// Validate date is in future
export const validateFutureDate = (date: string, time?: string): boolean => {
  const inputDate = new Date(`${date}${time ? ` ${time}` : ''}`);
  const now = new Date();
  return inputDate > now;
};