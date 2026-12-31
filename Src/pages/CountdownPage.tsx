import { useCallback, useState } from 'react';
import { Brand } from '../components/Brand';
import { CelebrationScene } from '../components/CelebrationScene';
import { CountdownClock } from '../components/CountdownClock';
import { HeroCarousel } from '../components/HeroCarousel';
import { LodgeCarousel } from '../components/LodgeCarousel';
import { ThankYouMessage } from '../components/ThankYouMessage';
import { WelcomeMessage } from '../components/WelcomeMessage';
import { useCountdown } from '../hooks/useCountdown';

export function CountdownPage() {
  const [celebrationYear, setCelebrationYear] = useState<number | null>(null);
  const [shareStatus, setShareStatus] = useState('');
  const openCelebration = useCallback((year: number) => setCelebrationYear(year), []);
  const countdown = useCountdown(openCelebration);

  const shareCountdown = async (): Promise<void> => {
    const shareData = {
      title: 'New Year Countdown | Sawela Capella Lodge',
      text: 'Count down to a new beginning with Sawela Capella Lodge.',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus('Thanks for sharing the moment.');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        setShareStatus('Countdown link copied.');
      } else {
        setShareStatus('Sharing is not available in this browser.');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShareStatus('Unable to share right now.');
    }
  };

  return (
    <>
      <div className="relative isolate flex h-[100dvh] w-full flex-col overflow-hidden bg-page-glow text-lodge-cream">
        <div className="pointer-events-none absolute -left-[28%] top-[8%] z-0 aspect-square w-[min(48vw,600px)] rounded-full bg-lodge-highlight opacity-[.16] blur-[105px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-[25%] -bottom-[34%] z-0 aspect-square w-[min(48vw,600px)] rounded-full bg-lodge-gold opacity-[.16] blur-[105px]" aria-hidden="true" />
        <div className="pointer-events-none absolute right-[8%] top-[24%] z-0 aspect-square w-[min(38vw,460px)] rounded-full bg-[#df634a] opacity-[.08] blur-[120px]" aria-hidden="true" />
        <LodgeCarousel />

        <header className="relative z-10 flex h-[clamp(62px,9vh,90px)] w-full flex-none items-center justify-between bg-[rgba(20,19,18,0.24)] px-5 text-lodge-cream backdrop-blur-lg sm:px-8 lg:px-14 xl:px-24 max-[767px]:h-[64px] max-[620px]:h-[56px] max-[410px]:h-[48px]">
          <a className="absolute left-1/2 inline-flex -translate-x-1/2 no-underline" href="#home" aria-label="Sawela Capella Lodge home">
            <Brand />
          </a>
          <span className="ml-auto inline-flex items-center gap-2 font-mono text-[8px] tracking-[.12em] text-[#dcd6cd]/75 max-[620px]:hidden">
            <span className="h-[6px] w-[6px] rounded-full bg-lodge-highlight shadow-[0_0_10px_rgba(240,170,86,0.65)]" />
            NAIROBI <span className="text-lodge-highlight">/</span> EAT
          </span>
        </header>
        <div className="relative z-10 flex h-[clamp(112px,14vh,132px)] w-full flex-none items-start px-5 pt-[12px] sm:px-8 lg:px-14 xl:px-24 max-[620px]:h-[80px] max-[410px]:h-[76px]">
          <img
            className="h-auto w-[clamp(180px,23vw,280px)] max-[620px]:w-[180px]"
            src="/images/logo/logo.png"
            alt="Sawela Capella Lodge logo"
          />
        </div>
        <WelcomeMessage />

        <main className="relative z-10 mx-auto grid min-h-0 w-[94%] max-w-[1720px] flex-1 grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] items-center gap-[clamp(20px,4vw,56px)] py-[18px] max-[767px]:flex max-[767px]:w-[88%] max-[767px]:max-w-[620px] max-[767px]:flex-col max-[767px]:justify-center max-[767px]:gap-[clamp(13px,3vh,24px)] max-[767px]:py-[10px] [@media(max-height:620px)]:gap-[14px] [@media(max-height:620px)]:py-[2px] [@media(max-width:767px)_and_(max-height:620px)]:gap-[4px] [@media(max-height:410px)]:gap-[5px] [@media(max-height:410px)]:py-[3px]" id="home">
          <section className="flex w-full flex-col items-center text-center md:items-start md:text-left" aria-labelledby="hero-title">
            <h1 id="hero-title" className="sr-only">A new year. A new glow.</h1>
            <HeroCarousel />
            <div className="mt-[clamp(12px,2vh,20px)] flex w-full max-w-[390px] items-center justify-center gap-3 md:justify-start max-[767px]:mt-[12px] [@media(max-height:620px)]:mt-0 [@media(max-height:410px)]:mt-[2px]">
              <button
                className="inline-flex min-h-[42px] items-center justify-center gap-[10px] border border-lodge-gold bg-lodge-gold px-[14px] font-mono text-[8px] tracking-[.12em] text-lodge-cream transition hover:-translate-y-0.5 hover:border-lodge-hover hover:bg-lodge-hover max-[410px]:min-h-[34px] [@media(max-height:410px)]:min-h-[30px]"
                type="button"
                onClick={() => openCelebration(countdown.year)}
              >
                  <span className="grid h-[18px] w-[18px] place-items-center rounded-full border border-white/60 pl-0.5 text-[6px] text-lodge-cream" aria-hidden="true">▶</span>
                PREVIEW MIDNIGHT
              </button>
              <button className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-transparent bg-transparent px-[10px] font-mono text-[8px] tracking-[.12em] text-[#dcd6cd] transition hover:text-lodge-highlight max-[410px]:min-h-[34px] [@media(max-height:410px)]:min-h-[30px]" type="button" onClick={shareCountdown}>
                SHARE <span className="text-[13px] text-lodge-highlight" aria-hidden="true">↗</span>
              </button>
            </div>
            <span className="mt-2 block min-h-4 font-mono text-[9px] text-lodge-highlight [@media(max-height:620px)]:mt-[2px] [@media(max-height:620px)]:min-h-[10px] [@media(max-height:410px)]:hidden" role="status" aria-live="polite">{shareStatus}</span>
          </section>

          <CountdownClock countdown={countdown} />
        </main>

        <footer className="relative z-10 flex h-[clamp(58px,8vh,76px)] w-full flex-none flex-col justify-end border-t border-[#e6dfd5]/20 px-5 font-mono text-[7px] tracking-[.1em] text-[#9e978e] sm:px-8 lg:px-14 xl:px-24">
          <ThankYouMessage />
          <div className="flex h-[clamp(22px,3.8vh,34px)] w-full flex-none items-center justify-between max-[767px]:h-[28px] max-[620px]:h-[24px] max-[410px]:h-[21px]">
            <span>SAWELA CAPELLA LODGE</span>
            <span className="text-[#dcd6cd]/70 max-[767px]:hidden">HERE&apos;S TO WHAT&apos;S NEXT</span>
            <span>NEW YEAR <b className="font-normal text-lodge-highlight">{countdown.year}</b></span>
          </div>
        </footer>
      </div>

      {celebrationYear !== null && (
        <CelebrationScene
          year={celebrationYear}
          onClose={() => setCelebrationYear(null)}
        />
      )}
    </>
  );
}
