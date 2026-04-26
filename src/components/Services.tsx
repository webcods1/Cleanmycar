import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Shield, Sparkles, Waves, Zap } from 'lucide-react';

const services = [
  {
    title: 'Exterior Detail',
    description: 'Deep foam wash, clay bar treatment, and hand drying for a mirror finish.',
    icon: <Waves className="h-8 w-8 text-lime-500" />,
    price: 'From Rs. 499',
  },
  {
    title: 'Interior Revival',
    description: 'Full vacuum, steam cleaning, and leather conditioning for a fresh feel.',
    icon: <Sparkles className="h-8 w-8 text-lime-500" />,
    price: 'From Rs. 799',
  },
  {
    title: 'Ceramic Coating',
    description: 'Long-lasting protection against scratches and environmental damage.',
    icon: <Shield className="h-8 w-8 text-lime-500" />,
    price: 'From Rs. 2,999',
  },
  {
    title: 'Express Shine',
    description: 'Quick exterior wash and tire dressing for those on the go.',
    icon: <Zap className="h-8 w-8 text-lime-500" />,
    price: 'From Rs. 299',
  },
];

const ServiceCard = ({ service }: { service: (typeof services)[number] }) => (
  <div className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 shadow-2xl backdrop-blur-sm transition-colors hover:border-lime-500/55 hover:bg-white/10">
    <div className="mb-6 inline-block w-fit rounded-2xl bg-white/5 p-4 transition-colors duration-300 group-hover:bg-lime-500 group-hover:text-slate-950">
      {service.icon}
    </div>
    <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
    <p className="mb-8 min-h-20 text-slate-400">{service.description}</p>
    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
      <span className="text-xl font-black text-lime-500">{service.price}</span>
      <button className="text-sm font-black uppercase tracking-widest text-white transition-colors hover:text-lime-500">
        Details -&gt;
      </button>
    </div>
  </div>
);

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const showPreviousService = () => {
    setActiveService((current) => (current === 0 ? services.length - 1 : current - 1));
  };

  const showNextService = () => {
    setActiveService((current) => (current === services.length - 1 ? 0 : current + 1));
  };

  useEffect(() => {
    const serviceTimer = window.setTimeout(showNextService, 4200);
    return () => window.clearTimeout(serviceTimer);
  }, [activeService]);

  return (
    <section id="services" className="bg-black pb-24 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-4xl font-black uppercase tracking-tighter text-white md:text-5xl"
          >
            Premium <span className="text-lime-500">Services</span>
          </motion.h2>
          <div className="mx-auto h-2 w-24 rounded-full bg-lime-500"></div>
        </div>

        <div className="hidden grid-cols-4 gap-6 lg:grid">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>

        <div className="relative mx-auto flex min-h-[28rem] max-w-5xl items-center justify-center overflow-hidden px-3 py-8 sm:min-h-[31rem] lg:hidden">
          {services.map((service, index) => {
            const stackPosition = (index - activeService + services.length) % services.length;
            const isActive = stackPosition === 0;
            const cardLift = 24;

            return (
              <motion.div
                key={service.title}
                initial={false}
                animate={{
                  x: stackPosition * 24,
                  y: stackPosition * 22 - cardLift,
                  scale: 1 - stackPosition * 0.06,
                  opacity: stackPosition > 2 ? 0.45 : 1,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                style={{ zIndex: services.length - stackPosition }}
                className={`group absolute w-[min(88vw,24rem)] rounded-[2rem] border p-8 shadow-2xl backdrop-blur-sm transition-colors sm:p-10 ${
                  isActive ? 'pointer-events-auto border-lime-500/55 bg-white/10' : 'pointer-events-none border-white/10 bg-white/[0.045]'
                }`}
              >
                <div className="mb-6 inline-block rounded-2xl bg-white/5 p-4 transition-colors duration-300 group-hover:bg-lime-500 group-hover:text-slate-950">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
                <p className="mb-8 min-h-20 text-slate-400">{service.description}</p>
                <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
                  <span className="text-xl font-black text-lime-500">{service.price}</span>
                  <button className="text-sm font-black uppercase tracking-widest text-white transition-colors hover:text-lime-500">
                    Details -&gt;
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-2 flex -translate-y-3 items-center justify-center gap-4 sm:mt-8 sm:translate-y-0 lg:hidden">
          <button
            type="button"
            aria-label="Previous service"
            onClick={showPreviousService}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-lime-500/35 bg-white/5 text-lime-400 transition hover:bg-lime-500 hover:text-black"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {services.map((service, index) => (
              <button
                key={service.title}
                type="button"
                aria-label={`Show ${service.title}`}
                aria-current={activeService === index ? 'true' : undefined}
                onClick={() => setActiveService(index)}
                className={`h-2 rounded-full transition-all ${
                  activeService === index ? 'w-8 bg-lime-500' : 'w-2 bg-white/30 hover:bg-lime-300'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next service"
            onClick={showNextService}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-lime-500/35 bg-white/5 text-lime-400 transition hover:bg-lime-500 hover:text-black"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
