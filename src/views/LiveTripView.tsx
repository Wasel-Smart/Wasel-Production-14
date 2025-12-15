import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone, Star } from 'lucide-react';

// This is a placeholder for the real map component
const LiveMap = () => <div className="bg-gray-200 h-full w-full rounded-lg">Map Placeholder</div>;

export default function LiveTripView({ tripId }: { tripId: string | null }) {
  // In a real app, you would use the tripId to fetch live data

  return (
    <div className="w-full h-screen bg-gray-900 text-white flex flex-col">
      {/* Top Bar: Trip Status */}
      <motion.div 
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="p-4 bg-black/30 backdrop-blur-sm flex justify-between items-center"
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

      {/* Main Content: The Map */}
      <div className="flex-1 p-4">
        <LiveMap />
      </div>

      {/* Bottom Control Deck */}
      <motion.div 
        initial={{ y: 200 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="p-4 bg-black/30 backdrop-blur-sm rounded-t-2xl"
      >
        <div className="flex justify-around items-center">
            <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white">
                <MessageCircle className="w-7 h-7" />
                <span>مراسلة</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white">
                <Phone className="w-7 h-7" />
                <span>اتصال</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-300 hover:text-white">
                <Star className="w-7 h-7" />
                <span>تقييم الرحلة</span>
            </button>
        </div>
      </motion.div>
    </div>
  );
}
