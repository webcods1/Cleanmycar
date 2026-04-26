import { useEffect, useState, type MouseEvent } from 'react';

const FloatingWhatsApp = () => {
  const [isMobileActive, setIsMobileActive] = useState(false);
  const whatsappLink = 'https://wa.me/918086711264';

  useEffect(() => {
    if (!isMobileActive) {
      return;
    }

    const resetTimer = window.setTimeout(() => setIsMobileActive(false), 5000);
    return () => window.clearTimeout(resetTimer);
  }, [isMobileActive]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const isMobileView = window.matchMedia('(max-width: 639px)').matches;

    if (isMobileView && !isMobileActive) {
      event.preventDefault();
      setIsMobileActive(true);
    }
  };

  return (
    <div className="light-button fixed bottom-5 right-5 z-[75] sm:bottom-8 sm:right-8">
      <a
        className={`bt${isMobileActive ? ' is-mobile-active' : ''}`}
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label={isMobileActive ? 'Open WhatsApp chat' : 'Show WhatsApp chat button'}
        onClick={handleClick}
      >
        <div className="light-holder" aria-hidden="true">
          <div className="dot" />
          <div className="light" />
        </div>
        <div className="button-holder">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16.01 3.2c-7.06 0-12.8 5.63-12.8 12.56 0 2.38.69 4.7 1.99 6.7L3.1 28.8l6.57-2.04a13.09 13.09 0 0 0 6.34 1.62c7.06 0 12.8-5.63 12.8-12.56S23.07 3.2 16.01 3.2Zm0 22.95c-1.95 0-3.86-.53-5.52-1.53l-.39-.23-3.89 1.2 1.24-3.71-.25-.39a10.19 10.19 0 0 1-1.75-5.72c0-5.69 4.74-10.32 10.56-10.32s10.56 4.63 10.56 10.32c0 5.7-4.74 10.38-10.56 10.38Zm5.79-7.73c-.31-.16-1.86-.9-2.15-1-.29-.11-.5-.16-.71.15-.21.31-.82 1-.99 1.2-.18.21-.36.23-.67.08-.31-.16-1.31-.47-2.49-1.5-.92-.81-1.54-1.81-1.72-2.12-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.54-.08-.16-.71-1.68-.97-2.3-.26-.6-.52-.52-.71-.53h-.6c-.21 0-.54.08-.82.39-.29.31-1.07 1.03-1.07 2.51s1.1 2.91 1.25 3.12c.16.21 2.16 3.24 5.23 4.54.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.86-.75 2.12-1.47.26-.72.26-1.34.18-1.47-.08-.14-.29-.22-.6-.38Z" />
          </svg>
          <span>WhatsApp</span>
        </div>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
