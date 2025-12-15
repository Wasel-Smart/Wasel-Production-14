// Testing utilities and helpers for production-grade testing

import { render, RenderOptions } from '@testing-library/react';
import { ReactElement } from 'react';
import { AuthProvider } from '../contexts/AuthContext';
import { BrowserRouter } from 'react-router-dom';

// Mock user for testing
export const mockUser = {
  id: 'test-user-id',
  email: 'test@example.com',
  name: 'Test User',
  phone: '+971501234567',
  isVerified: true,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

// Mock trip data
export const mockTrip = {
  id: 'test-trip-id',
  driverId: 'test-driver-id',
  type: 'wasel' as const,
  from: {
    lat: 25.2048,
    lng: 55.2708,
    address: 'Dubai Marina',
    city: 'Dubai',
    country: 'UAE',
  },
  to: {
    lat: 25.1972,
    lng: 55.2744,
    address: 'Business Bay',
    city: 'Dubai',
    country: 'UAE',
  },
  stops: [],
  departureDate: '2024-01-20',
  departureTime: '14:00',
  availableSeats: 3,
  totalSeats: 4,
  pricePerSeat: 25,
  vehicleModel: 'Toyota Camry',
  acceptPackages: true,
  status: 'active' as const,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

// Mock package data
export const mockPackage = {
  id: 'test-package-id',
  senderId: 'test-sender-id',
  recipientPhone: '+971501234567',
  from: mockTrip.from,
  to: mockTrip.to,
  size: 'medium' as const,
  weight: 5,
  description: 'Test package',
  value: 100,
  hasInsurance: true,
  status: 'pending' as const,
  trackingId: 'WD123456',
  photos: [],
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

// Custom render function with providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialEntries?: string[];
  user?: typeof mockUser | null;
}

export function renderWithProviders(
  ui: ReactElement,
  options: CustomRenderOptions = {}
) {
  const { initialEntries = ['/'], user = mockUser, ...renderOptions } = options;

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <BrowserRouter>
        <AuthProvider initialUser={user}>
          {children}
        </AuthProvider>
      </BrowserRouter>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

// Mock API responses
export const mockApiResponse = {
  success: <T>(data: T) => ({
    success: true as const,
    data,
  }),
  error: (message: string, code: string = 'SERVER_ERROR') => ({
    success: false as const,
    error: {
      code,
      message,
    },
  }),
};

// Mock fetch for API testing
export function mockFetch(responses: Record<string, any>) {
  const originalFetch = global.fetch;
  
  global.fetch = jest.fn((url: string, options?: RequestInit) => {
    const method = options?.method || 'GET';
    const key = `${method} ${url}`;
    
    if (responses[key]) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(responses[key]),
      } as Response);
    }
    
    return Promise.resolve({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ error: 'Not found' }),
    } as Response);
  });
  
  return () => {
    global.fetch = originalFetch;
  };
}

// Test data generators
export const generateTestTrip = (overrides: Partial<typeof mockTrip> = {}) => ({
  ...mockTrip,
  ...overrides,
  id: `trip-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
});

export const generateTestUser = (overrides: Partial<typeof mockUser> = {}) => ({
  ...mockUser,
  ...overrides,
  id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
});

export const generateTestPackage = (overrides: Partial<typeof mockPackage> = {}) => ({
  ...mockPackage,
  ...overrides,
  id: `package-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
});

// Performance testing utilities
export function measureRenderTime(component: ReactElement): Promise<number> {
  return new Promise((resolve) => {
    const start = performance.now();
    
    renderWithProviders(component);
    
    // Use setTimeout to measure after render
    setTimeout(() => {
      const end = performance.now();
      resolve(end - start);
    }, 0);
  });
}

// Accessibility testing helpers
export const axeConfig = {
  rules: {
    // Disable color contrast checking for now
    'color-contrast': { enabled: false },
    // Add other rule configurations as needed
  },
};

// Mock geolocation
export function mockGeolocation(coords: { latitude: number; longitude: number }) {
  const mockGeolocation = {
    getCurrentPosition: jest.fn((success) =>
      success({
        coords: {
          latitude: coords.latitude,
          longitude: coords.longitude,
          accuracy: 10,
        },
      })
    ),
    watchPosition: jest.fn(),
    clearWatch: jest.fn(),
  };

  Object.defineProperty(global.navigator, 'geolocation', {
    value: mockGeolocation,
    writable: true,
  });

  return mockGeolocation;
}

// Mock localStorage
export function mockLocalStorage() {
  const store: Record<string, string> = {};

  const mockStorage = {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      Object.keys(store).forEach(key => delete store[key]);
    }),
  };

  Object.defineProperty(window, 'localStorage', {
    value: mockStorage,
    writable: true,
  });

  return mockStorage;
}

// Test environment setup
export function setupTestEnvironment() {
  // Mock console methods to reduce noise in tests
  const originalConsole = { ...console };
  
  beforeEach(() => {
    console.warn = jest.fn();
    console.error = jest.fn();
  });
  
  afterEach(() => {
    Object.assign(console, originalConsole);
  });
  
  // Mock window.matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
  
  // Mock IntersectionObserver
  global.IntersectionObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));
}