import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles } from 'lucide-react';

const serviceLinks = [
  { label: 'Exterior Detail', href: '#services' },
  { label: 'Interior Revival', href: '#services' },
  { label: 'Ceramic Coating', href: '#services' },
  { label: 'Express Shine', href: '#services' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-black text-slate-100">
      <div className="border-y border-lime-500/25 bg-lime-500 text-black">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em]">Ready for a spotless ride?</p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
              Book your next car care session today.
            </h2>
          </div>
          <a
            href="tel:+919876543210"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-black px-6 text-sm font-black uppercase tracking-widest text-white transition hover:bg-slate-900 sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-lime-500 p-1.5 shadow-lg shadow-lime-500/20">
                <img
                  src="/logo.png"
                  alt="Clean My Car Logo"
                  className="h-full w-full object-contain"
                />
              </span>
            </a>
            <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
              Premium car washing and detailing for daily drives, weekend rides, and vehicles that deserve a little extra shine.
            </p>
            <div className="mt-8 grid gap-3 text-sm font-semibold text-slate-300 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-lime-500" />
                Trained detailing team
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-lime-500" />
                Eco-friendly products
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.24em] text-white">Services</h3>
            <ul className="mt-6 space-y-3 text-slate-400">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-lime-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.24em] text-white">Explore</h3>
            <ul className="mt-6 space-y-3 text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-lime-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.24em] text-white">Contact</h3>
            <ul className="mt-6 space-y-4 text-slate-400">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />
                <a href="tel:+919876543210" className="transition hover:text-lime-400">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />
                <a href="mailto:hello@cleanmycar.com" className="transition hover:text-lime-400">
                  hello@cleanmycar.com
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />
                <span>Doorstep service in your area</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />
                <span>Mon - Sat, 8am - 7pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-7 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {currentYear}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="mailto:hello@cleanmycar.com" className="transition hover:text-white">
              hello@cleanmycar.com
            </a>
            <a
              href="#contact"
              aria-label="Chat with Clean My Car"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-lime-400 hover:bg-lime-500 hover:text-black"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
