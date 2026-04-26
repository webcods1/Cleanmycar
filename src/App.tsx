import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const heroImages = [
  { src: '/banner.png', alt: 'Clean My Car Banner' },
  { src: '/banner1.png', alt: 'Clean My Car Banner service highlight' },
];

function App() {
  const [activeHeroImage, setActiveHeroImage] = useState(0);

  useEffect(() => {
    const slideTimer = window.setTimeout(() => {
      setActiveHeroImage((current) => (current === heroImages.length - 1 ? 0 : current + 1));
    }, 9000);

    return () => window.clearTimeout(slideTimer);
  }, [activeHeroImage]);

  return (
    <div id="home" className="min-h-screen bg-black text-slate-50 overflow-x-hidden">
      <Navbar />
      <main className="bg-black">
        <section className="relative z-[60] overflow-hidden bg-black pt-20 sm:pt-24">
          <div className="relative w-full overflow-hidden">
            <div
              className="flex w-[200%] transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeHeroImage * 50}%)` }}
            >
              {heroImages.map((image) => (
                <img 
                  key={image.src}
                  src={image.src} 
                  alt={image.alt} 
                  className="block h-auto w-1/2 shrink-0 object-contain"
                />
              ))}
            </div>
            {/* Subtle overlay */}
            <div className="pointer-events-none absolute inset-0 bg-slate-950/5"></div>
            <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm sm:bottom-6 sm:gap-3 sm:px-4">
              {heroImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  aria-label={`Show banner ${index + 1}`}
                  aria-current={activeHeroImage === index ? 'true' : undefined}
                  onClick={() => setActiveHeroImage(index)}
                  className={`hero-slide-indicator ${activeHeroImage === index ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </section>

        <Services />
        <WhyChooseUs />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
