import { motion } from 'framer-motion';
import { MessageCircle, Phone, Star } from 'lucide-react';
import LiveTripMap from '../components/map/LiveTripMap'; // Correctly import our new live map component

export default function LiveTripView({ tripId }: { tripId: string | null }) {

  return (
    <div className="w-full h-screen bg-gray-900 text-white flex flex-col">
      {/* Top Bar: Trip Status - This is a layer on top of the map */}
      <motion.div 
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/70 to-transparent flex justify-between items-center z-10"
      >
        <div>
          <p className="text-sm text-gray-400">متجه إلى أبوظبي</p>
          <p className="text-xl font-bold">الوصول المتوقع: 08:45 مساءً</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">الكابتن</p>
          <p className="text-xl font-bold">أحمد حسن</p>
        </div>
      </motion.div>

      {/* Main Content: The Live Map takes the entire screen space */}
      <div className="flex-1 w-full h-full">
        <LiveTripMap />
      </div>

      {/* Bottom Control Deck - This is a layer on top of the map */}
      <motion.div 
        initial={{ y: 200 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent z-10"
      >
        <div className="flex justify-around items-center max-w-md mx-auto bg-black/50 backdrop-blur-md p-3 rounded-full">
            <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white transition-colors">
                <MessageCircle className="w-7 h-7" />
                <span className="text-xs">مراسلة</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white transition-colors">
                <Phone className="w-7 h-7" />
                <span className="text-xs">اتصال</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white transition-colors">
                <Star className="w-7 h-7" />
                <span className="text-xs">تقييم</span>
            </button>
        </div>
      </motion.div>
    </div>
  );
}
