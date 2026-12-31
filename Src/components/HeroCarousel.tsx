import { useEffect, useState } from 'react';

const slides = [
  {
    image: '/images/WhatsApp%20Image%202026-12-30%20at%2019.48.18.jpeg',
    alt: 'Sawela Capella Lodge celebration',
    eyebrow: 'A NIGHT TO REMEMBER',
    title: 'A new year. A new glow.',
    description: 'One more night beneath the stars. A whole new year of possibility.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-30%20at%2017.31.55.jpeg',
    alt: 'Sawela Capella Lodge staff celebrating together',
    eyebrow: 'OUR TEAM',
    title: 'The people behind every warm welcome.',
    description: 'Celebrating together at Sawela Capella.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-30%20at%2017.31.56.jpeg',
    alt: 'Sawela Capella Lodge team sharing a celebration',
    eyebrow: 'OUR TEAM',
    title: 'A team that makes every moment brighter.',
    description: 'Here is to the people who make every stay special.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-30%20at%2017.31.56%20(1).jpeg',
    alt: 'Sawela Capella Lodge staff gathered together',
    eyebrow: 'OUR TEAM',
    title: 'Celebrating together.',
    description: 'The heart of Sawela Capella is its people.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-29%20at%2019.57.33.jpeg',
    alt: 'Sawela Capella Lodge staff',
    eyebrow: 'OUR TEAM',
    title: 'Together is how we make it memorable.',
    description: 'A warm welcome, shared by our team.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-30%20at%2017.31.58.jpeg',
    alt: 'Sawela Capella Lodge staff',
    eyebrow: 'OUR TEAM',
    title: 'A celebration made brighter together.',
    description: 'Here is to the people behind every moment.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-30%20at%2017.31.58%20(1).jpeg',
    alt: 'Sawela Capella Lodge staff',
    eyebrow: 'OUR TEAM',
    title: 'Proud to celebrate our people.',
    description: 'The heart of Sawela Capella is its team.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-30%20at%2017.31.59.jpeg',
    alt: 'Sawela Capella Lodge staff',
    eyebrow: 'OUR TEAM',
    title: 'A new year, together.',
    description: 'Celebrating every member of our team.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2007.09.30.jpeg',
    alt: 'Sawela Capella Lodge staff',
    eyebrow: 'OUR TEAM',
    title: 'A night to celebrate together.',
    description: 'Here is to the people who make every stay memorable.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2007.09.30%20(2).jpeg',
    alt: 'Sawela Capella Lodge team',
    eyebrow: 'OUR TEAM',
    title: 'Together at Sawela Capella.',
    description: 'Celebrating the team and the year ahead.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2007.09.30%20(3).jpeg',
    alt: 'Sawela Capella Lodge staff',
    eyebrow: 'OUR TEAM',
    title: 'The heart of every welcome.',
    description: 'A new year, celebrated together.',
  },
  {
    image: '/staff/Chef%E2%80%99s%20Haven%20Portrait.png',
    alt: 'Chef at work in the Sawela Capella kitchen',
    eyebrow: 'OUR TEAM',
    title: 'A taste of Sawela hospitality.',
    description: 'Crafted with care by our culinary team.',
  },
  {
    image: '/staff/Warm%20Hospitality%20Reception%20Portrait.png',
    alt: 'Sawela Capella receptionist welcoming a guest',
    eyebrow: 'OUR TEAM',
    title: 'A warm welcome, every time.',
    description: 'Our team is here to make every stay special.',
  },
  {
    image: '/staff/Saturday%20Rhumba%20Night%20at%20Sawela.png',
    alt: 'Guests enjoying Saturday Rhumba Night at Sawela',
    eyebrow: 'LIFE AT SAWELA',
    title: 'An evening full of rhythm.',
    description: 'Sharing good music and great moments together.',
  },
  {
    image: '/staff/Smiling%20Teens%20in%20Scenic%20Lodge%20Interior.png',
    alt: 'Young guests smiling inside the lodge',
    eyebrow: 'LIFE AT SAWELA',
    title: 'Memories for every generation.',
    description: 'A special place to make moments together.',
  },
  {
    image: '/staff/Sunlit%20Poolside%20Uniform%20Portrait.png',
    alt: 'Sawela Capella team member by the pool',
    eyebrow: 'OUR TEAM',
    title: 'Hospitality in every detail.',
    description: 'Meet the people who make Sawela feel like home.',
  },
  {
    image: '/staff/Festive%20Lobby%20Portrait%20by%20the%20Christmas%20Tree.png',
    alt: 'Sawela Capella team member in the festive lodge lobby',
    eyebrow: 'OUR TEAM',
    title: 'A little festive Sawela spirit.',
    description: 'Our team is ready to make your celebrations special.',
  },
  {
    image: '/staff/Warm%20Hospitality%20at%20the%20Decorated%20Dining%20Table.png',
    alt: 'Sawela Capella team member preparing a festive dining table',
    eyebrow: 'OUR TEAM',
    title: 'Thoughtful touches make the moment.',
    description: 'A welcoming table, prepared with care.',
  },
  {
    image: '/staff/Festive%20Holiday%20Banquet%20Setup.png',
    alt: 'Festive holiday banquet setup at Sawela Capella Lodge',
    eyebrow: 'LIFE AT SAWELA',
    title: 'Gather around for something special.',
    description: 'A festive setting for good food and great company.',
  },
  {
    image: '/staff/Warm%20Lobby%20Portrait%20of%20Mwanasha%20Muthoka.png',
    alt: 'Mwanasha Muthoka in the Sawela Capella Lodge lobby',
    eyebrow: 'OUR TEAM',
    title: 'A warm welcome at every turn.',
    description: 'Meet the people who make Sawela feel like home.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2011.58.57.jpeg',
    alt: 'Sawela Capella Lodge team member',
    eyebrow: 'OUR TEAM',
    title: 'The people who make Sawela special.',
    description: 'Celebrating the faces behind every warm welcome.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2014.02.08.jpeg',
    alt: 'Sawela Capella Lodge team member',
    eyebrow: 'OUR TEAM',
    title: 'A warm team, a bright future.',
    description: 'Celebrating the people at the heart of every stay.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2014.02.09%20(1).jpeg',
    alt: 'Sawela Capella Lodge team member',
    eyebrow: 'OUR TEAM',
    title: 'Together, we welcome the new year.',
    description: 'Here is to more shared moments and warm hospitality.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2014.02.09%20(2).jpeg',
    alt: 'Sawela Capella Lodge team member',
    eyebrow: 'OUR TEAM',
    title: 'Made memorable by our people.',
    description: 'The Sawela Capella team celebrates the year ahead.',
  },
  {
    image: '/staff/WhatsApp%20Image%202026-12-31%20at%2014.02.09%20(3).jpeg',
    alt: 'Sawela Capella Lodge team member',
    eyebrow: 'OUR TEAM',
    title: 'Hospitality with heart.',
    description: 'A new year of care, celebration and togetherness.',
  },
  {
    image: '/staff/Bright%20Hotel%20Buffet%20with%20Chefs%20and%20Guests.png',
    alt: 'Chefs and guests sharing a buffet at Sawela Capella Lodge',
    eyebrow: 'LIFE AT SAWELA',
    title: 'Good food, shared together.',
    description: 'Gathering around the table for memorable moments.',
  },
  {
    image: '/staff/Smiling%20Chef%20at%20the%20Wok.png',
    alt: 'Sawela Capella chef cooking at the wok',
    eyebrow: 'OUR TEAM',
    title: 'Made with skill and care.',
    description: 'Our culinary team brings every meal to life.',
  },
  {
    image: '/staff/Smiling%20Chef%20in%20a%20Warm%20Kitchen.png',
    alt: 'Sawela Capella chef smiling in the kitchen',
    eyebrow: 'OUR TEAM',
    title: 'A little warmth from our kitchen.',
    description: 'Celebrating the people behind every delicious moment.',
  },
  {
    image: '/staff/Vibrant%20Holiday%20Poolside%20Server.png',
    alt: 'Sawela Capella server welcoming guests by the pool',
    eyebrow: 'OUR TEAM',
    title: 'Bringing the celebration poolside.',
    description: 'Thoughtful service makes every moment brighter.',
  },
  {
    image: '/staff/Warm%20Hotel%20Hospitality%20Welcome.png',
    alt: 'Sawela Capella staff member offering a warm welcome',
    eyebrow: 'OUR TEAM',
    title: 'A warm welcome is always waiting.',
    description: 'Our team is here to make you feel at home.',
  },
  {
    image: '/staff/Welcoming%20Customer%20Lounge%20Reception.png',
    alt: 'Sawela Capella team member welcoming guests in the lounge',
    eyebrow: 'OUR TEAM',
    title: 'Welcome to your Sawela moment.',
    description: 'Hospitality begins with a friendly hello.',
  },
  {
    image: '/staff/Young%20Team%20Portrait%20in%20a%20Garden.png',
    alt: 'Sawela Capella team together in the garden',
    eyebrow: 'OUR TEAM',
    title: 'A team growing together.',
    description: 'Here is to shared moments and a bright year ahead.',
  },
  {
    image: '/staff/Professional%20Foil-Lined%20BBQ%20Station.png',
    alt: 'Professional foil-lined barbecue station at Sawela Capella Lodge',
    eyebrow: 'LIFE AT SAWELA',
    title: 'A feast prepared for the occasion.',
    description: 'Sharing great food and good company at Sawela.',
  },
] as const;

export function HeroCarousel() {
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
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 9000);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const showSlide = (index: number): void => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  return (
    <section
      className="relative h-[clamp(320px,52vh,460px)] w-full overflow-hidden rounded-2xl border border-lodge-gold/40 bg-[#17130f]/80 md:-ml-[clamp(10px,1.2vw,20px)] md:w-[calc(100%_+_clamp(10px,1.2vw,20px))] max-[767px]:h-[clamp(240px,36vh,300px)] [@media(max-height:620px)]:h-[clamp(150px,26vh,210px)] [@media(max-height:410px)]:h-[105px]"
      role="region"
      aria-label="Sawela Capella team and New Year message"
      aria-roledescription="carousel"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      {slides.map((slide, index) => {
        const isActive = activeIndex === index;

        return (
          <article
            className="absolute inset-0 flex flex-col items-center justify-end px-[clamp(18px,3vw,30px)] pb-9 pt-5 text-center transition-opacity duration-[1800ms] ease-in-out max-[767px]:px-5 max-[767px]:pb-8 [@media(max-height:620px)]:pb-7 [@media(max-height:410px)]:px-3 [@media(max-height:410px)]:pb-6"
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={!isActive}
            style={{
              opacity: isActive ? 1 : 0,
              pointerEvents: isActive ? 'auto' : 'none',
              transition: reducedMotion ? 'none' : 'opacity 1800ms ease-in-out',
            }}
          >
            {'image' in slide && (
              <>
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  src={slide.image}
                  alt={slide.alt}
                  loading={index <= 1 ? 'eager' : 'lazy'}
                  style={{
                    objectPosition: 'center 20%',
                    filter: 'contrast(1.08) saturate(1.08)',
                  }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,15,12,0.04),rgba(17,15,12,0.02)_50%,rgba(17,15,12,0.14)),linear-gradient(0deg,rgba(17,15,12,0.42),rgba(17,15,12,0.02)_80%)]" />
              </>
            )}
            {!('image' in slide) && (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(240,170,86,0.2),transparent_55%),linear-gradient(135deg,#211b15,#141312)]" />
            )}

            <div className="relative z-10 max-w-[440px]">
              <p className="mb-2 mt-0 font-mono text-[8px] tracking-[.15em] text-lodge-highlight [@media(max-height:410px)]:mb-1">
                {slide.eyebrow}
              </p>
              {index === 0 ? (
                <h2 className="m-0 text-[clamp(34px,4.2vw,56px)] font-normal leading-[.98] tracking-[-.075em] text-lodge-cream max-[767px]:text-[clamp(34px,9vw,46px)] [@media(max-height:620px)]:text-[clamp(25px,5.4vh,36px)] [@media(max-height:410px)]:text-[21px]">
                  A new year.
                  <span className="block text-lodge-card">A new <em className="font-display font-medium not-italic text-lodge-highlight">glow.</em></span>
                </h2>
              ) : (
                <h2 className="m-0 text-[clamp(23px,2.7vw,34px)] font-semibold leading-[1.05] tracking-[-.045em] text-lodge-cream [text-shadow:0_2px_12px_rgba(0,0,0,0.65)] max-[767px]:text-[clamp(21px,5.5vw,28px)] [@media(max-height:410px)]:text-[18px]">
                  {slide.title}
                </h2>
              )}
              <p className="mb-0 mt-2 max-w-[370px] text-[12px] leading-[1.5] text-[#fff1d2]/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)] max-[767px]:text-[11px] [@media(max-height:620px)]:hidden">
                {slide.description}
              </p>
            </div>
          </article>
        );
      })}

      <button
        className="absolute left-2 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/35 text-xl text-white transition hover:bg-black/60"
        type="button"
        aria-label="Show previous slide"
        onClick={() => showSlide(activeIndex - 1)}
      >
        <span aria-hidden="true">‹</span>
      </button>
      <button
        className="absolute right-2 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/35 text-xl text-white transition hover:bg-black/60"
        type="button"
        aria-label="Show next slide"
        onClick={() => showSlide(activeIndex + 1)}
      >
        <span aria-hidden="true">›</span>
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 text-center font-mono text-[9px] tracking-[.12em] text-white/80" aria-label={`Slide ${activeIndex + 1} of ${slides.length}`}>
        {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  );
}
