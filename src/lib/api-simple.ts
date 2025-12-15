import { supabase } from './supabase';
import { logger } from './logger';
import type { ApiResponse } from '../types';

// Simplified API client - removes complexity while maintaining functionality
class SimpleApiClient {
  private async handleRequest<T>(
    operation: () => Promise<any>,
    errorMessage: string
  ): Promise<ApiResponse<T>> {
    try {
      const result = await operation();
      
      if (result.error) {
        logger.error(errorMessage, result.error);
        return {
          success: false,
          error: {
            code: 'API_ERROR',
            message: result.error.message || errorMessage,
          },
        };
      }

      return {
        success: true,
        data: result.data,
      };
    } catch (error) {
      logger.error(errorMessage, error as Error);
      return {
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: 'Network error occurred',
        },
      };
    }
  }

  // Trips
  async getTrips(filters?: Record<string, any>) {
    return this.handleRequest(
      () => {
        let query = supabase.from('trips').select('*').eq('status', 'active');
        
        if (filters?.from) query = query.ilike('from_address', `%${filters.from}%`);
        if (filters?.to) query = query.ilike('to_address', `%${filters.to}%`);
        if (filters?.date) query = query.eq('departure_date', filters.date);
        
        return query.limit(20);
      },
      'Failed to fetch trips'
    );
  }

  async createTrip(tripData: any) {
    const user = await supabase.auth.getUser();
    if (!user.data.user) throw new Error('Not authenticated');

    return this.handleRequest(
      () => supabase.from('trips').insert({
        ...tripData,
        driver_id: user.data.user!.id,
      }).select().single(),
      'Failed to create trip'
    );
  }

  async bookTrip(tripId: string, seats: number) {
    const user = await supabase.auth.getUser();
    if (!user.data.user) throw new Error('Not authenticated');

    return this.handleRequest(
      () => supabase.rpc('book_trip', {
        p_trip_id: tripId,
        p_passenger_id: user.data.user!.id,
        p_seats_booked: seats,
        p_total_price: 0, // Calculate on server
      }),
      'Failed to book trip'
    );
  }

  // Packages
  async createPackage(packageData: any) {
    const user = await supabase.auth.getUser();
    if (!user.data.user) throw new Error('Not authenticated');

    return this.handleRequest(
      () => supabase.from('packages').insert({
        ...packageData,
        sender_id: user.data.user!.id,
        tracking_id: 'WD' + Math.random().toString().substr(2, 6),
      }).select().single(),
      'Failed to create package'
    );
  }

  async getPackage(trackingId: string) {
    return this.handleRequest(
      () => supabase.from('packages').select('*').eq('tracking_id', trackingId).single(),
      'Failed to fetch package'
    );
  }
}

export const api = new SimpleApiClient();