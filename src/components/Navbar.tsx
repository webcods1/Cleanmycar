import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="absolute top-0 z-[80] flex w-full justify-center px-0 md:top-6 md:px-4">
      <nav className="w-full max-w-none overflow-hidden border-b border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl md:max-w-3xl md:border md:border-white/20">
        <div className="px-4 sm:px-6 md:px-8">
          <div className="grid h-16 grid-cols-2 items-center md:grid-cols-3">
            {/* Left: Logo */}
            <div className="flex justify-start">
              <div className="h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-full bg-lime-500 p-1.5 border border-white/30 shadow-lg">
                <img 
                  src="/logo.png" 
                  alt="Clean My Car Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            
            {/* Center: Nav Links */}
            <div className="hidden md:flex justify-center">
              <div className="flex items-center space-x-8 text-xs sm:text-sm font-black uppercase tracking-widest text-white">
                <a href="#home" className="hover:text-lime-400 transition-colors">Home</a>
                <a href="#services" className="hover:text-lime-400 transition-colors">Services</a>
                <a href="#booking" className="hover:text-lime-400 transition-colors">Booking</a>
              </div>
            </div>

            {/* Right: Contact Button / Mobile Menu Toggle */}
            <div className="flex justify-end items-center space-x-4">
              <div className="hidden md:block">
                <a href="#booking" className="px-6 py-2 rounded-full bg-lime-500 text-slate-950 hover:bg-lime-400 transition-all shadow-lg text-xs sm:text-sm font-black uppercase tracking-widest">Contact</a>
              </div>
              <div className="md:hidden">
                <button
                  type="button"
                  aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={isOpen}
                  onClick={() => setIsOpen((open) => !open)}
                  className="mobile-menu-toggle"
                >
                  <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
                  <span className="mobile-menu-toggle-line" />
                  <span className="mobile-menu-toggle-line" />
                  <span className="mobile-menu-toggle-line" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[90] md:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="absolute right-0 top-0 flex h-dvh w-screen flex-col bg-black/95 px-6 py-7 shadow-2xl ring-1 ring-white/10"
            >
              <div className="mb-10 flex items-center justify-between">
                <div className="h-12 w-12 overflow-hidden rounded-full bg-lime-500 p-1.5">
                  <img
                    src="/logo.png"
                    alt="Clean My Car Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeMenu}
                  aria-expanded="true"
                  className="mobile-menu-toggle mobile-menu-toggle-panel"
                >
                  <span className="sr-only">Close menu</span>
                  <span className="mobile-menu-toggle-line" />
                  <span className="mobile-menu-toggle-line" />
                  <span className="mobile-menu-toggle-line" />
                </button>
              </div>

              <div className="space-y-4 text-3xl font-black uppercase tracking-wide text-white">
                <a href="#home" onClick={closeMenu} className="block border-b border-white/10 pb-4 hover:text-lime-400">Home</a>
                <a href="#services" onClick={closeMenu} className="block border-b border-white/10 pb-4 hover:text-lime-400">Services</a>
                <a href="#booking" onClick={closeMenu} className="block border-b border-white/10 pb-4 hover:text-lime-400">Booking</a>
              </div>

              <a
                href="#booking"
                onClick={closeMenu}
                className="mt-auto flex h-14 items-center justify-center rounded-full bg-lime-500 text-lg font-black uppercase tracking-widest text-black shadow-lg"
              >
                Contact
              </a>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
