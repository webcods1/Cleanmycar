import { motion, type Variants } from 'framer-motion';

const workVideos = [
  {
    src: '/video.mp4',
    label: 'Real customer car cleaning work video 1',
  },
  {
    src: '/video1.mp4',
    label: 'Real customer car cleaning work video 2',
  },
];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const CustomerWorks = () => {
  return (
    <section id="customer-works" className="bg-black pb-24 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-4xl font-black uppercase tracking-tighter text-white md:text-5xl"
          >
            Real Customer <span className="text-lime-500">Works</span>
          </motion.h2>
          <div className="mx-auto h-2 w-24 rounded-full bg-lime-500"></div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={itemVariants}
          className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2"
        >
          {workVideos.map((video) => (
            <div
              key={video.src}
              className="overflow-hidden rounded-lg border border-white/10 bg-slate-950 shadow-2xl"
            >
              <div className="relative aspect-video bg-slate-900">
                <video
                  src={video.src}
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  aria-label={video.label}
                />
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.instagram.com/cleanmycar.official/?__pwa=1"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-lime-500 px-8 py-3 text-sm font-black uppercase tracking-widest text-slate-950 shadow-lg transition hover:bg-lime-400"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
};

export default CustomerWorks;
