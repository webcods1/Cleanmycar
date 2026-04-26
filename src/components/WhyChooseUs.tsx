import { motion, type Variants } from 'framer-motion';
import { Clock, ShieldCheck, ThumbsUp, Trophy } from 'lucide-react';

const reasons = [
  {
    title: "Premium Quality",
    description: "We use only the finest eco-friendly products and state-of-the-art equipment to ensure your car gets the best treatment possible.",
    icon: <Trophy className="h-8 w-8 text-lime-500" />
  },
  {
    title: "Professional Team",
    description: "Our detailing experts are highly trained and passionate about bringing the showroom shine back to every vehicle.",
    icon: <ShieldCheck className="h-8 w-8 text-lime-500" />
  },
  {
    title: "Time Efficient",
    description: "We value your time. Our streamlined process ensures high-quality results in the shortest possible time frame.",
    icon: <Clock className="h-8 w-8 text-lime-500" />
  },
  {
    title: "100% Satisfaction",
    description: "We aren't happy until you are. Your satisfaction is our top priority, backed by our quality guarantee.",
    icon: <ThumbsUp className="h-8 w-8 text-lime-500" />
  }
];

const itemContainerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 120,
    scale: 0.94,
    filter: 'blur(8px)',
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: 'easeOut',
    },
  },
};

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="bg-slate-950 pb-24 pt-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter"
          >
            Why Choose <span className="text-lime-500">Us?</span>
          </motion.h2>
          <div className="w-24 h-2 bg-lime-500 mx-auto rounded-full"></div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.35, margin: '0px 0px -12% 0px' }}
          variants={itemContainerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center group"
            >
              <div className="mb-6 flex justify-center">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-lime-500 group-hover:text-slate-950 transition-all duration-300 transform group-hover:scale-110 shadow-sm border border-white/5">
                  {reason.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
