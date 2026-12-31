import { useEffect, useState } from 'react';

const photos = [
  '/images/Aerial%20and%20Pool%20View.jpg',
  '/images/Aerial%20and%20Pool%20View%20(1).jpg',
  '/images/Capella%20aerial%20view.jpeg',
  '/images/Capella%20aerial%20view%20(1).jpeg',
  '/images/DJI_20251010205418_0001_D.jpg',
  '/images/Entrance.jpg',
  '/images/Living%20Room%20Aerial.jpg',
  '/images/Skylouge.jpeg',
  '/images/DJI_20251010163010_0014_D.jpg',
  '/images/IMG_5110.jpg',
  '/images/PHOTO-2026-03-12-10-40-21.jpg',
  '/images/Pool%20&%20Sunset.jpeg',
  '/images/famtrip26b-435.jpg',
  '/images/WhatsApp%20Image%202026-12-29%20at%2019.57.28.jpeg',
  '/images/WhatsApp%20Image%202026-12-29%20at%2019.57.30.jpeg',
  '/images/WhatsApp%20Image%202026-12-29%20at%2019.57.31.jpeg',
  '/images/WhatsApp%20Image%202026-12-29%20at%2019.57.34%20(1).jpeg',
  '/images/WhatsApp%20Image%202026-12-29%20at%2019.57.34%20(2).jpeg',
  '/images/WhatsApp%20Image%202026-12-29%20at%2019.57.34.jpeg',
  '/images/WhatsApp%20Image%202026-12-30%20at%2019.48.16.jpeg',
  '/images/WhatsApp%20Image%202026-12-30%20at%2019.48.17.jpeg',
  '/images/WhatsApp%20Image%202026-12-30%20at%2019.48.18.jpeg',
];

export function LodgeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event: MediaQueryListEvent): void => setReducedMotion(event.matches);

    setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 15000);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const showPhoto = (index: number): void => {
    setActiveIndex((index + photos.length) % photos.length);
  };

  return (
    <section
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#17130f]"
      role="region"
      aria-label="Sawela Capella Lodge background photos"
      aria-roledescription="carousel"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      {photos.map((photo, index) => (
        <img
          className="absolute inset-0 h-full w-full object-cover"
          key={photo}
          src={photo}
          alt=""
          aria-hidden="true"
          loading={index === 0 ? 'eager' : 'lazy'}
          style={{
            opacity: activeIndex === index ? 1 : 0,
            transform: `scale(${activeIndex === index ? 1 : 1.04})`,
            filter: 'brightness(0.9) saturate(1.02) contrast(1.04)',
            transition: reducedMotion ? 'none' : 'opacity 2600ms ease-in-out, transform 15000ms ease-out, filter 2600ms ease-in-out',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,15,12,0.56),rgba(17,15,12,0.3)_52%,rgba(17,15,12,0.5)),linear-gradient(0deg,rgba(17,15,12,0.25),rgba(17,15,12,0.06))]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_48%,transparent_5%,rgba(17,15,12,0.14)_100%)]" />

      <div className="pointer-events-auto absolute bottom-[52px] right-5 flex items-center gap-1.5 lg:right-24" role="group" aria-label="Choose a background photo">
        {photos.map((photo, index) => (
          <button
            className={`grid h-6 w-6 place-items-center rounded-full transition-colors ${activeIndex === index ? 'text-lodge-highlight' : 'text-white/65 hover:text-white'}`}
            key={photo}
            type="button"
            aria-label={`Show background photo ${index + 1} of ${photos.length}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            onClick={() => showPhoto(index)}
          >
            <span className={`h-1.5 rounded-full transition-all ${activeIndex === index ? 'w-4 bg-lodge-highlight' : 'w-1.5 bg-current'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
