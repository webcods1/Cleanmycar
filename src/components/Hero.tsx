import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/cleanmycar.jpeg" 
          alt="Luxury Car Wash" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm font-medium text-slate-400">Trusted by 2000+ car owners</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Give Your Car the <br />
            <span className="gradient-text">Premium Shine</span> It Deserves
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Experience the ultimate luxury car detailing service. We bring the sparkle back to your ride with eco-friendly products and professional care.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-4 bg-primary-600 text-white rounded-full font-bold flex items-center justify-center hover:bg-primary-500 transition-all group">
              Book Your Wash
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 glass-morphism text-white rounded-full font-bold hover:bg-white/10 transition-all">
              View Services
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 right-0 p-10 hidden lg:block">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-morphism p-6 rounded-2xl max-w-xs"
        >
          <p className="text-slate-300 italic mb-4">
            "The best detailing service I've ever used. My car looks brand new!"
          </p>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">JD</div>
            <div>
              <p className="text-sm font-bold text-white">John Doe</p>
              <p className="text-xs text-slate-400">Tesla Model S Owner</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
