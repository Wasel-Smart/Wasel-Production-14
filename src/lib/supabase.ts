import { createClient } from '@supabase/supabase-js';
import { logger } from './logger';
import { validateEnvironment } from './security';

// Validate environment variables
const envValidation = validateEnvironment();
if (!envValidation.isValid) {
  logger.error('Supabase configuration invalid', undefined, {
    errors: envValidation.errors,
  });
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Create Supabase client with enhanced configuration
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce',
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
  global: {
    headers: {
      'X-Client-Info': 'wassel-web@1.0.0',
    },
  },
});

// Database types (generated from Supabase)
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          phone?: string;
          avatar?: string;
          is_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          phone?: string;
          avatar?: string;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          phone?: string;
          avatar?: string;
          is_verified?: boolean;
          updated_at?: string;
        };
      };
      trips: {
        Row: {
          id: string;
          driver_id: string;
          type: 'wasel' | 'raje3';
          from_lat: number;
          from_lng: number;
          from_address: string;
          from_city: string;
          from_country: string;
          to_lat: number;
          to_lng: number;
          to_address: string;
          to_city: string;
          to_country: string;
          stops: any[];
          departure_date: string;
          departure_time: string;
          return_date?: string;
          return_time?: string;
          available_seats: number;
          total_seats: number;
          price_per_seat: number;
          vehicle_model: string;
          accept_packages: boolean;
          status: 'active' | 'completed' | 'cancelled';
          notes?: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          driver_id: string;
          type: 'wasel' | 'raje3';
          from_lat: number;
          from_lng: number;
          from_address: string;
          from_city: string;
          from_country: string;
          to_lat: number;
          to_lng: number;
          to_address: string;
          to_city: string;
          to_country: string;
          stops?: any[];
          departure_date: string;
          departure_time: string;
          return_date?: string;
          return_time?: string;
          available_seats: number;
          total_seats: number;
          price_per_seat: number;
          vehicle_model: string;
          accept_packages?: boolean;
          status?: 'active' | 'completed' | 'cancelled';
          notes?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          available_seats?: number;
          status?: 'active' | 'completed' | 'cancelled';
          updated_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          trip_id: string;
          passenger_id: string;
          seats_booked: number;
          total_price: number;
          status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          trip_id: string;
          passenger_id: string;
          seats_booked: number;
          total_price: number;
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
          updated_at?: string;
        };
      };
      packages: {
        Row: {
          id: string;
          sender_id: string;
          recipient_id?: string;
          recipient_phone: string;
          from_lat: number;
          from_lng: number;
          from_address: string;
          from_city: string;
          from_country: string;
          to_lat: number;
          to_lng: number;
          to_address: string;
          to_city: string;
          to_country: string;
          size: 'small' | 'medium' | 'large';
          weight: number;
          description: string;
          value?: number;
          has_insurance: boolean;
          status: 'pending' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
          tracking_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          sender_id: string;
          recipient_id?: string;
          recipient_phone: string;
          from_lat: number;
          from_lng: number;
          from_address: string;
          from_city: string;
          from_country: string;
          to_lat: number;
          to_lng: number;
          to_address: string;
          to_city: string;
          to_country: string;
          size: 'small' | 'medium' | 'large';
          weight: number;
          description: string;
          value?: number;
          has_insurance?: boolean;
          status?: 'pending' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
          tracking_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          status?: 'pending' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
          updated_at?: string;
        };
      };
      package_photos: {
        Row: {
          id: string;
          package_id: string;
          type: 'pickup' | 'delivery';
          url: string;
          timestamp: string;
        };
        Insert: {
          id?: string;
          package_id: string;
          type: 'pickup' | 'delivery';
          url: string;
          timestamp?: string;
        };
        Update: {
          url?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: 'info' | 'success' | 'warning' | 'error';
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          message: string;
          type?: 'info' | 'success' | 'warning' | 'error';
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          is_read?: boolean;
        };
      };
    };
  };
}

// Auth helpers
export const auth = {
  async signUp(email: string, password: string, userData: { name: string; phone?: string }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });

    if (error) {
      logger.error('Auth signup failed', error);
      throw error;
    }

    return data;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      logger.error('Auth signin failed', error);
      throw error;
    }

    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      logger.error('Auth signout failed', error);
      throw error;
    }
  },

  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error) {
      logger.error('Get current user failed', error);
      return null;
    }

    return user;
  },

  async signInWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      logger.error('Google signin failed', error);
      throw error;
    }

    return data;
  },

  async signInWithFacebook() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'facebook',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      logger.error('Facebook signin failed', error);
      throw error;
    }

    return data;
  },

  onAuthStateChange(callback: (user: any) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
      logger.info('Auth state changed', { event, userId: session?.user?.id });
      callback(session?.user || null);
    });
  },
};

// Real-time subscriptions
export const realtime = {
  subscribeToTrips(callback: (payload: any) => void) {
    return supabase
      .channel('trips')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'trips' }, 
        callback
      )
      .subscribe();
  },

  subscribeToBookings(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`bookings:${userId}`)
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'bookings',
          filter: `passenger_id=eq.${userId}`
        }, 
        callback
      )
      .subscribe();
  },

  subscribeToPackages(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`packages:${userId}`)
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'packages',
          filter: `sender_id=eq.${userId}`
        }, 
        callback
      )
      .subscribe();
  },

  unsubscribe(subscription: any) {
    return supabase.removeChannel(subscription);
  },
};

// Storage helpers
export const storage = {
  async uploadFile(bucket: string, path: string, file: File) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      logger.error('File upload failed', error);
      throw error;
    }

    return data;
  },

  getPublicUrl(bucket: string, path: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);

    return data.publicUrl;
  },
};