// Simplified validation - essential checks only
export const validate = {
  email: (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
  
  phone: (phone: string): boolean => /^\+?[1-9]\d{1,14}$/.test(phone.replace(/\s/g, '')),
  
  required: (value: any): boolean => {
    if (typeof value === 'string') return value.trim().length > 0;
    return value != null && value !== '';
  },
  
  trip: (data: any): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!validate.required(data.from)) errors.push('Pickup location required');
    if (!validate.required(data.to)) errors.push('Destination required');
    if (!validate.required(data.departureDate)) errors.push('Date required');
    if (!validate.required(data.departureTime)) errors.push('Time required');
    if (!data.totalSeats || data.totalSeats < 1 || data.totalSeats > 8) {
      errors.push('Seats must be between 1-8');
    }
    if (!data.pricePerSeat || data.pricePerSeat < 5) {
      errors.push('Price must be at least AED 5');
    }
    
    return { isValid: errors.length === 0, errors };
  },
  
  package: (data: any): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!validate.required(data.from)) errors.push('Pickup location required');
    if (!validate.required(data.to)) errors.push('Delivery location required');
    if (!validate.required(data.description)) errors.push('Package description required');
    if (!validate.phone(data.recipientPhone)) errors.push('Valid phone number required');
    
    return { isValid: errors.length === 0, errors };
  },
};

// Simple sanitization
export const sanitize = (input: string): string => 
  input.replace(/[<>]/g, '').trim().substring(0, 1000);