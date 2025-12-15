import { motion } from 'framer-motion';
import { Logo } from '../components/Logo';
import { Button } from '../components/ui/button';

export default function LandingPage({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="w-full h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      
      {/* Background Starfield Effect */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute w-px h-full bg-white/10 top-0 left-1/4"></div>
        <div className="absolute w-px h-full bg-white/10 top-0 left-1/2"></div>
        <div className="absolute w-px h-full bg-white/10 top-0 left-3/4"></div>
        <div className="absolute h-px w-full bg-white/10 top-1/4 left-0"></div>
        <div className="absolute h-px w-full bg-white/10 top-1/2 left-0"></div>
        <div className="absolute h-px w-full bg-white/10 top-3/4 left-0"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* The Animated Logo */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-48 h-48 md:w-64 md:h-64 mb-8"
        >
          <Logo animated={true} />
        </motion.div>

        {/* The Slogan */}
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight"
        >
          واصل. وما بعده
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-lg md:text-xl text-gray-300 mt-4 max-w-2xl"
        >
          شبكتك الذكية للتنقل الآمن والمستدام. شارك رحلتك، أوصل شحنتك، وكن جزءاً من المستقبل.
        </motion.p>

        {/* Call to Action */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12"
        >
          <Button 
            size="lg" 
            onClick={onNavigate}
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/30"
          >
            ابدأ رحلتك الآن
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
