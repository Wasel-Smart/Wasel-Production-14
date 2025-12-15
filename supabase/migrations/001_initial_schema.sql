-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table (extends auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  avatar TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trips table
CREATE TABLE public.trips (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  driver_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  type TEXT CHECK (type IN ('wasel', 'raje3')) NOT NULL,
  from_lat DECIMAL(10, 8) NOT NULL,
  from_lng DECIMAL(11, 8) NOT NULL,
  from_address TEXT NOT NULL,
  from_city TEXT NOT NULL,
  from_country TEXT NOT NULL,
  to_lat DECIMAL(10, 8) NOT NULL,
  to_lng DECIMAL(11, 8) NOT NULL,
  to_address TEXT NOT NULL,
  to_city TEXT NOT NULL,
  to_country TEXT NOT NULL,
  stops JSONB DEFAULT '[]'::jsonb,
  departure_date DATE NOT NULL,
  departure_time TIME NOT NULL,
  return_date DATE,
  return_time TIME,
  available_seats INTEGER NOT NULL CHECK (available_seats >= 0),
  total_seats INTEGER NOT NULL CHECK (total_seats > 0),
  price_per_seat DECIMAL(10, 2) NOT NULL CHECK (price_per_seat > 0),
  vehicle_model TEXT NOT NULL,
  accept_packages BOOLEAN DEFAULT FALSE,
  status TEXT CHECK (status IN ('active', 'completed', 'cancelled')) DEFAULT 'active',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE public.bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE NOT NULL,
  passenger_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  seats_booked INTEGER NOT NULL CHECK (seats_booked > 0),
  total_price DECIMAL(10, 2) NOT NULL CHECK (total_price > 0),
  status TEXT CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(trip_id, passenger_id)
);

-- Create packages table
CREATE TABLE public.packages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  sender_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  recipient_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  recipient_phone TEXT NOT NULL,
  from_lat DECIMAL(10, 8) NOT NULL,
  from_lng DECIMAL(11, 8) NOT NULL,
  from_address TEXT NOT NULL,
  from_city TEXT NOT NULL,
  from_country TEXT NOT NULL,
  to_lat DECIMAL(10, 8) NOT NULL,
  to_lng DECIMAL(11, 8) NOT NULL,
  to_address TEXT NOT NULL,
  to_city TEXT NOT NULL,
  to_country TEXT NOT NULL,
  size TEXT CHECK (size IN ('small', 'medium', 'large')) NOT NULL,
  weight DECIMAL(5, 2) NOT NULL CHECK (weight > 0),
  description TEXT NOT NULL,
  value DECIMAL(10, 2),
  has_insurance BOOLEAN DEFAULT FALSE,
  status TEXT CHECK (status IN ('pending', 'picked_up', 'in_transit', 'delivered', 'cancelled')) DEFAULT 'pending',
  tracking_id TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT CHECK (type IN ('info', 'success', 'warning', 'error')) DEFAULT 'info',
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_trips_departure ON public.trips(departure_date, departure_time);
CREATE INDEX idx_trips_location ON public.trips(from_city, to_city);
CREATE INDEX idx_trips_driver ON public.trips(driver_id);
CREATE INDEX idx_trips_status ON public.trips(status);
CREATE INDEX idx_bookings_passenger ON public.bookings(passenger_id);
CREATE INDEX idx_packages_sender ON public.packages(sender_id);
CREATE INDEX idx_packages_tracking ON public.packages(tracking_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_trips_updated_at BEFORE UPDATE ON public.trips FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_packages_updated_at BEFORE UPDATE ON public.packages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create function to book a trip
CREATE OR REPLACE FUNCTION book_trip(
  p_trip_id UUID,
  p_passenger_id UUID,
  p_seats_booked INTEGER,
  p_total_price DECIMAL
)
RETURNS TABLE(
  id UUID,
  trip_id UUID,
  passenger_id UUID,
  seats_booked INTEGER,
  total_price DECIMAL,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE
) AS $$
DECLARE
  booking_record RECORD;
BEGIN
  -- Check availability
  IF NOT EXISTS (
    SELECT 1 FROM public.trips 
    WHERE trips.id = p_trip_id 
    AND available_seats >= p_seats_booked 
    AND status = 'active'
  ) THEN
    RAISE EXCEPTION 'Trip not available';
  END IF;

  -- Create booking
  INSERT INTO public.bookings (trip_id, passenger_id, seats_booked, total_price)
  VALUES (p_trip_id, p_passenger_id, p_seats_booked, p_total_price)
  RETURNING * INTO booking_record;

  -- Update seats
  UPDATE public.trips 
  SET available_seats = available_seats - p_seats_booked
  WHERE trips.id = p_trip_id;

  RETURN QUERY SELECT 
    booking_record.id,
    booking_record.trip_id,
    booking_record.passenger_id,
    booking_record.seats_booked,
    booking_record.total_price,
    booking_record.status,
    booking_record.created_at,
    booking_record.updated_at;
END;
$$ LANGUAGE plpgsql;

-- RLS policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- User policies
CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Trip policies
CREATE POLICY "Anyone can view active trips" ON public.trips FOR SELECT USING (status = 'active');
CREATE POLICY "Users can create trips" ON public.trips FOR INSERT WITH CHECK (auth.uid() = driver_id);
CREATE POLICY "Drivers can update own trips" ON public.trips FOR UPDATE USING (auth.uid() = driver_id);

-- Booking policies
CREATE POLICY "Users can view own bookings" ON public.bookings FOR SELECT USING (auth.uid() = passenger_id);
CREATE POLICY "Users can create bookings" ON public.bookings FOR INSERT WITH CHECK (auth.uid() = passenger_id);

-- Package policies
CREATE POLICY "Users can view own packages" ON public.packages FOR SELECT USING (auth.uid() = sender_id);
CREATE POLICY "Users can create packages" ON public.packages FOR INSERT WITH CHECK (auth.uid() = sender_id);