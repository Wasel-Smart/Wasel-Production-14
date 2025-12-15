// Essential Constants Only
export const APP_CONFIG = {
  NAME: 'Wassel',
  VERSION: '1.0.0',
} as const;

// Revenue Configuration
export const REVENUE_CONFIG = {
  PEAK_MULTIPLIER: 1.5,
  PACKAGE_RATE_PER_KM: 2.5,
  INSURANCE_RATE: 0.02,
  EXTRA_STOP_FEE: 10,
} as const;

// Package Sizes
export const PACKAGE_SIZES = {
  small: { label: 'Small (<2kg)', basePrice: 15 },
  medium: { label: 'Medium (2-18kg)', basePrice: 35 },
  large: { label: 'Large (>20kg)', basePrice: 60 },
} as const;

// Messages
export const MESSAGES = {
  TRIP_CREATED: 'Trip published successfully!',
  PACKAGE_BOOKED: 'Package delivery booked!',
  REQUIRED_FIELDS: 'Please fill in all required fields',
  NETWORK_ERROR: 'Network error. Please try again.',
  UNAUTHORIZED: 'Please sign in to continue',
} as const;