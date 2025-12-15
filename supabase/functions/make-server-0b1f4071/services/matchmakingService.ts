import { supabaseAdmin } from "../_shared/supabase.ts";
import { createNotification } from "../_shared/utils.ts";

export class MatchmakingService {

  /**
   * Creates a new trip request (a "Trip Wish").
   */
  async createTripWish(passengerId: string, from: string, to: string, desiredDate: string) {
    const { data, error } = await supabaseAdmin
      .from('trip_wishes')
      .insert({ passenger_id: passengerId, from_location: from, to_location: to, desired_date: desiredDate, status: 'pending' });

    if (error) throw new Error("Failed to save your trip wish.");
    return data;
  }

  /**
   * Finds matching trip wishes when a new trip is created.
   * This should be called in the background after a driver creates a trip.
   */
  async findMatchesForTrip(trip: any) {
    const { data: wishes, error } = await supabaseAdmin
      .from('trip_wishes')
      .select('*, passenger:profiles(full_name)')
      .eq('from_location', trip.from_location)
      .eq('to_location', trip.to_location)
      .eq('status', 'pending');

    if (error || !wishes) return;

    // In a real system, you'd also match on date proximity.
    for (const wish of wishes) {
      const content = `يا ${wish.passenger.full_name.split(' ')[0]}، وجدنا رحلة ممتازة لك من ${trip.from_location} إلى ${trip.to_location}!`;
      createNotification(wish.passenger_id, content, {
        type: 'trip_match',
        link: `/find-ride?from=${trip.from_location}&to=${trip.to_location}`,
        icon: 'sparkles'
      });

      // Mark the wish as notified to avoid spamming the user.
      await supabaseAdmin.from('trip_wishes').update({ status: 'notified' }).eq('id', wish.id);
    }
  }
}
