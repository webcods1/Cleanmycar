import { useState, type FormEvent } from 'react';

const BookingForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setIsSubmitted(true);
  };

  return (
    <section id="booking" className="bg-black pb-24 pt-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-4xl font-black uppercase tracking-tighter text-white md:text-5xl">
            Book a <span className="text-lime-500">Wash</span>
          </h2>
          <div className="mx-auto h-2 w-24 rounded-full bg-lime-500"></div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-lg border border-white/10 bg-slate-950 p-5 shadow-2xl sm:p-8 md:grid-cols-2"
        >
          <label className="grid gap-2 text-sm font-bold text-slate-300">
            Name
            <input
              name="name"
              type="text"
              required
              className="h-12 rounded-md border border-white/10 bg-black px-4 text-white outline-none transition focus:border-lime-500"
              placeholder="Your name"
            />
          </label>

          <label className="grid gap-2 text-sm font-bold text-slate-300">
            Phone
            <input
              name="phone"
              type="tel"
              required
              className="h-12 rounded-md border border-white/10 bg-black px-4 text-white outline-none transition focus:border-lime-500"
              placeholder="Your phone number"
            />
          </label>

          <label className="grid gap-2 text-sm font-bold text-slate-300">
            Service
            <select
              name="service"
              className="h-12 rounded-md border border-white/10 bg-black px-4 text-white outline-none transition focus:border-lime-500"
              defaultValue=""
            >
              <option value="" disabled>
                Select service
              </option>
              <option>Exterior Detail</option>
              <option>Interior Revival</option>
              <option>Ceramic Coating</option>
              <option>Express Shine</option>
            </select>
          </label>

          <label className="grid gap-2 text-sm font-bold text-slate-300">
            Preferred Date
            <input
              name="date"
              type="date"
              className="h-12 rounded-md border border-white/10 bg-black px-4 text-white outline-none transition focus:border-lime-500"
            />
          </label>

          <label className="grid gap-2 text-sm font-bold text-slate-300 md:col-span-2">
            Message
            <textarea
              name="message"
              rows={4}
              className="resize-none rounded-md border border-white/10 bg-black px-4 py-3 text-white outline-none transition focus:border-lime-500"
              placeholder="Tell us your car model or location"
            />
          </label>

          <div className="flex flex-col gap-4 md:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="h-12 rounded-full bg-lime-500 px-8 text-sm font-black uppercase tracking-widest text-slate-950 shadow-lg transition hover:bg-lime-400"
            >
              Send Request
            </button>
            {isSubmitted && (
              <p className="text-sm font-semibold text-lime-400">
                Thanks. We will contact you shortly.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
