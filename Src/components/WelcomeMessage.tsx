import { Fragment, useEffect, useState } from 'react';

const messages = [
  'Welcome To Sawela Capella Lodge End of Year Celebrations',
  'A special dedication to SawelaCapella Lodge fraternity from John && Alvin, IT Department.',
] as const;
const burnDuration = 2200;
const burnStagger = 35;

export function WelcomeMessage() {
  const [activeMessageIndex, setActiveMessageIndex] = useState(0);
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isBurning, setIsBurning] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const message = messages[activeMessageIndex];
  const burnSequenceDuration = burnDuration + (message.length - 1) * burnStagger;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event: MediaQueryListEvent): void => setReducedMotion(event.matches);

    setReducedMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setText(message);
      setIsTyping(false);
      setIsBurning(false);
      const messageTimer = window.setTimeout(
        () => setActiveMessageIndex((index) => (index + 1) % messages.length),
        20000,
      );
      return () => window.clearTimeout(messageTimer);
    }

    let position = 0;
    let typingTimer = 0;
    let cycleTimer = 0;
    const typeNextCharacter = (): void => {
      position += 1;
      setText(message.slice(0, position));

      if (position < message.length) {
        typingTimer = window.setTimeout(typeNextCharacter, 70);
      } else {
        setIsTyping(false);
      }
    };

    const beginBurn = (): void => {
      window.clearTimeout(typingTimer);
      setIsTyping(false);
      setIsBurning(true);
      typingTimer = window.setTimeout(() => {
        setText('');
        setIsBurning(false);
        setIsTyping(true);
        setActiveMessageIndex((index) => (index + 1) % messages.length);
      }, burnSequenceDuration + 120);
    };

    typingTimer = window.setTimeout(typeNextCharacter, 180);
    cycleTimer = window.setTimeout(beginBurn, 20000);

    return () => {
      window.clearTimeout(typingTimer);
      window.clearTimeout(cycleTimer);
    };
  }, [activeMessageIndex, burnSequenceDuration, message, reducedMotion]);

  let characterIndex = 0;

  return (
    <div className="relative z-10 flex h-[clamp(38px,5vh,48px)] flex-none items-center justify-center bg-transparent px-3 text-center">
      <p className="m-0 max-w-full font-sans text-[clamp(14px,2vw,28px)] font-semibold italic leading-tight tracking-[.04em] text-[#fff1d2] [text-shadow:0_0_16px_rgba(240,170,86,0.72),0_2px_8px_rgba(0,0,0,0.85)]" aria-hidden="true">
        {text.split(' ').map((word, wordIndex) => (
          <Fragment key={`${wordIndex}-${text.length}`}>
            {wordIndex > 0 && ' '}
            {Array.from(word).map((letter) => {
              const delay = characterIndex * burnStagger;
              characterIndex += 1;
              return (
                <span
                  className={isBurning ? 'inline-block animate-letter-burn motion-reduce:animate-none' : 'inline-block'}
                  key={characterIndex}
                  style={isBurning ? { animationDelay: `${delay}ms` } : undefined}
                >
                  {letter}
                </span>
              );
            })}
          </Fragment>
        ))}
        {isTyping && !reducedMotion && (
          <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-lodge-highlight motion-reduce:animate-none" />
        )}
      </p>
      <span className="sr-only" aria-live="polite">{message}</span>
    </div>
  );
}
