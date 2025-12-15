import { supabaseAdmin } from "../_shared/supabase.ts";
import { createNotification } from "../_shared/utils.ts";
import { NotFoundError, ForbiddenError } from "../_shared/errors.ts";

export class TripService {
    async createTrip(driverId: string, tripData: any) {
        const { data, error } = await supabaseAdmin
            .from('trips')
            .insert({ ...tripData, driver_id: driverId, status: 'pending' })
            .select()
            .single();
        
        if (error) throw error;
        return data;
    }

    async createBooking(passengerId: string, passengerName: string, tripId: string) {
        const { data: trip } = await supabaseAdmin.from('trips').select('driver_id, from_location').eq('id', tripId).single();
        if (!trip) throw new NotFoundError("هذه الرحلة غير موجودة.");

        // ... business logic for checking seats, etc. ...

        // ASYNC: Fire-and-forget notification
        createNotification(trip.driver_id, `طلب حجز جديد من ${passengerName} لرحلتك من ${trip.from_location}.`, { type: 'new_booking', link: `/my-trips?tab=as-driver`, icon: 'calendar-plus' });

        // ... insert booking ...
    }

    async completeTrip(tripId: string, userId: string) {
        const { error } = await supabaseAdmin.rpc('process_trip_completion', {
            trip_id_to_complete: tripId,
            completing_user_id: userId
        });

        if (error) {
            throw new ForbiddenError(error.message);
        }
    }
}
