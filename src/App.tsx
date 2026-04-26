import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Services from './components/Services';
import CustomerWorks from './components/CustomerWorks';
import WhyChooseUs from './components/WhyChooseUs';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CleaningLoader from './components/CleaningLoader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setIsLoading(false), 2200);
    return () => window.clearTimeout(loaderTimer);
  }, []);

  return (
    <div id="home" className="min-h-screen bg-black text-slate-50 overflow-x-hidden">
      {isLoading && <CleaningLoader />}
      <Navbar />
      <main className="bg-black">
        <section className="relative z-[60] overflow-hidden bg-black pt-20 sm:pt-24">
          <div className="relative w-full overflow-hidden">
            <img
              src="/banner.png"
              alt="Clean My Car Banner"
              className="block h-auto w-full object-contain"
            />
            <div className="pointer-events-none absolute inset-0 bg-slate-950/5"></div>
          </div>
        </section>

        <Services />
        <CustomerWorks />
        <WhyChooseUs />
        <BookingForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
