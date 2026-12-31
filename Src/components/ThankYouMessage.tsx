import { Fragment, useEffect, useState } from 'react';

const message = 'Thank you, esteemed guests, for celebrating with Sawela Capella Lodge.';
const words = message.split(' ');

export function ThankYouMessage() {
  const [cycle, setCycle] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event: MediaQueryListEvent): void => setReducedMotion(event.matches);

    setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => setCycle((current) => current + 1), 20000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  let characterIndex = 0;

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center px-4 text-center">
      <p className="m-0 max-w-[1100px] font-display text-[clamp(11px,1.45vw,18px)] leading-tight text-[#fff1d2] [text-shadow:0_0_16px_rgba(240,170,86,0.62)]" aria-hidden="true">
        {words.map((word, wordIndex) => (
          <Fragment key={`${cycle}-${wordIndex}`}>
            {wordIndex > 0 && ' '}
            {Array.from(word).map((letter) => {
              const delay = characterIndex * 38;
              characterIndex += 1;
              return (
                <span
                  className="inline-block animate-letter-fall motion-reduce:animate-none"
                  key={`${cycle}-${characterIndex}`}
                  style={{ animationDelay: `${delay}ms` }}
                >
                  {letter}
                </span>
              );
            })}
          </Fragment>
        ))}
      </p>
      <span className="sr-only">{message}</span>
    </div>
  );
}
