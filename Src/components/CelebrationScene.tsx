import { useEffect, useRef } from 'react';
import { Brand } from './Brand';
import { FireworksCanvas } from './FireworksCanvas';

type CelebrationSceneProps = {
  year: number;
  onClose: () => void;
};

const beamPositions = [
  'left-[2%] [--beam-color:rgba(240,170,86,0.34)] [--sweep-from:-21deg] [--sweep-to:-8deg]',
  'left-[22%] [--beam-color:rgba(196,124,43,0.32)] [--sweep-from:-12deg] [--sweep-to:4deg] [animation-delay:-2300ms]',
  'left-[42%] [--beam-color:rgba(255,227,176,0.26)] [--sweep-from:-7deg] [--sweep-to:8deg] [animation-delay:-4700ms]',
  'right-[22%] [--beam-color:rgba(227,141,69,0.3)] [--sweep-from:-4deg] [--sweep-to:12deg] [animation-delay:-1200ms]',
  'right-[2%] [--beam-color:rgba(240,170,86,0.3)] [--sweep-from:8deg] [--sweep-to:21deg] [animation-delay:-3800ms]',
] as const;

const prismPositions = [
  'left-[13%] top-[42%] [--prism-color:#f0aa56] [--prism-tilt-x:15deg] [--prism-tilt-y:28deg] [--prism-tilt-z:-11deg]',
  'left-[30%] top-[54%] h-[clamp(65px,11vh,104px)] w-[clamp(27px,3.6vw,52px)] [--prism-color:#c47c2b] [--prism-tilt-x:-9deg] [--prism-tilt-y:-31deg] [--prism-tilt-z:9deg] [animation-delay:-2700ms]',
  'right-[14%] top-[44%] [--prism-color:#ffe3b0] [--prism-tilt-x:12deg] [--prism-tilt-y:-26deg] [--prism-tilt-z:12deg] [animation-delay:-1400ms]',
  'right-[31%] top-[57%] h-[clamp(65px,11vh,104px)] w-[clamp(27px,3.6vw,52px)] [--prism-color:#e38d45] [--prism-tilt-x:-12deg] [--prism-tilt-y:32deg] [--prism-tilt-z:-8deg] [animation-delay:-4100ms] max-[767px]:hidden',
] as const;

const starPositions = [
  'left-[16%] top-[14%]',
  'right-[17%] top-[19%] [animation-delay:-1100ms]',
  'left-[25%] top-[43%] scale-[.78] [animation-delay:-1800ms]',
  'right-[24%] top-[54%] scale-[.72] [animation-delay:-500ms]',
] as const;

export function CelebrationScene({ year, onClose }: CelebrationSceneProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      className="fixed inset-0 m-0 h-[100dvh] w-screen max-h-none max-w-none animate-scene-in overflow-hidden border-0 bg-dialog-glow p-0 text-lodge-cream [isolation:isolate] backdrop:bg-black/90 motion-reduce:animate-none"
      ref={dialogRef}
      aria-labelledby="celebration-title"
      onClose={onClose}
    >
      <FireworksCanvas year={year} />
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
        <span className="absolute inset-0 animate-stars-twinkle bg-celebration-stars bg-no-repeat opacity-90 motion-reduce:animate-none" />
        <span className="absolute inset-0 animate-stars-twinkle bg-celebration-stars-alt bg-no-repeat opacity-80 [animation-delay:-1500ms] motion-reduce:animate-none" />
        {starPositions.map((position) => (
          <span
            className={`absolute h-3.5 w-3.5 animate-flare-pulse rounded-full bg-[radial-gradient(circle,#fff4df_0_1.5px,transparent_2.5px)] before:absolute before:left-1/2 before:top-1/2 before:h-[23px] before:w-px before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[linear-gradient(transparent,rgba(255,244,223,0.92),transparent)] before:content-[''] after:absolute after:left-1/2 after:top-1/2 after:h-px after:w-[23px] after:-translate-x-1/2 after:-translate-y-1/2 after:rotate-[35deg] after:bg-[linear-gradient(transparent,rgba(255,244,223,0.92),transparent)] after:content-[''] motion-reduce:animate-none ${position}`}
            key={position}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1000px] [transform-style:preserve-3d]" aria-hidden="true">
        <div className="before:absolute before:inset-0 before:bg-scene-haze before:content-['']" />
        <div className="absolute -bottom-[35%] left-[-15%] right-[-15%] h-[66%] origin-bottom bg-light-floor [mask-image:linear-gradient(to_top,#000_4%,transparent_88%)] [transform:perspective(520px)_rotateX(68deg)]" />
        <div className="absolute -left-[10%] -right-[10%] bottom-[17%] h-px bg-[linear-gradient(90deg,transparent,rgba(240,170,86,0.78)_28%,rgba(255,227,176,0.82)_51%,rgba(196,124,43,0.72)_73%,transparent)] shadow-[0_0_20px_4px_rgba(240,170,86,0.22)]" />
        {beamPositions.map((position) => (
          <span
            className={`absolute bottom-[-12%] h-[92%] w-[clamp(120px,19vw,270px)] origin-bottom animate-beam-sweep bg-light-beam opacity-25 [clip-path:polygon(48%_100%,52%_100%,100%_0,0_0)] motion-reduce:animate-none ${position}`}
            key={position}
          />
        ))}
        {prismPositions.map((position) => (
          <span
            className={`absolute h-[clamp(82px,15vh,138px)] w-[clamp(36px,5vw,72px)] animate-prism-float bg-crystal opacity-[.66] [clip-path:polygon(50%_0,100%_23%,82%_86%,50%_100%,18%_86%,0_23%)] [filter:drop-shadow(0_0_15px_var(--prism-color))] [transform-style:preserve-3d] after:absolute after:inset-0 after:bg-crystal-facet after:content-[''] after:[clip-path:polygon(50%_0,50%_100%,18%_86%,0_23%)] motion-reduce:animate-none ${position}`}
            key={position}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-[3] flex flex-col items-center justify-between px-[clamp(18px,4vw,48px)] py-[clamp(18px,4.2vh,46px)] text-center max-[620px]:px-4 [@media(max-height:620px)]:py-[14px]">
        <p className="m-0 font-mono text-[clamp(7px,.75vw,9px)] tracking-[.12em] text-[#dcd6cd]">
          SAWELA CAPELLA LODGE <span className="px-1.5 text-lodge-gold">·</span> EAST AFRICA
        </p>
        <div className="my-auto py-5 [@media(max-height:620px)]:py-3">
          <p className="mb-3 mt-0 font-mono text-[8px] tracking-[.12em] text-lodge-highlight [@media(max-height:620px)]:mb-2">THE NEXT CHAPTER STARTS NOW</p>
          <h2
            className="m-0 grid gap-0 text-[clamp(25px,5.2vw,66px)] font-semibold leading-[.98] tracking-[-.055em] text-lodge-cream [text-shadow:0_0_34px_rgba(240,170,86,0.22)]"
            id="celebration-title"
          >
            <span className="block animate-title-zoom [animation-delay:1400ms] [transform-style:preserve-3d] will-change-transform motion-reduce:animate-none">
              <span className="block animate-title-word [transform-style:preserve-3d] motion-reduce:animate-none">HAPPY</span>
            </span>
            <span className="block animate-title-zoom [animation-delay:2600ms] [transform-style:preserve-3d] will-change-transform motion-reduce:animate-none">
              <span className="block animate-title-word [animation-delay:160ms] [transform-style:preserve-3d] motion-reduce:animate-none">NEW YEAR</span>
            </span>
            <span className="block animate-title-zoom [animation-delay:3800ms] [transform-style:preserve-3d] will-change-transform motion-reduce:animate-none">
              <strong className="bg-year-gradient bg-clip-text bg-[length:220%_100%] text-[clamp(76px,16vw,170px)] font-bold leading-[.95] tracking-[-.11em] text-transparent [filter:drop-shadow(0_0_16px_rgba(240,170,86,0.38))] [transform-origin:center] animate-year motion-reduce:animate-none">{year}</strong>
            </span>
          </h2>
          <p className="mb-0 mt-[11px] text-[clamp(10px,1.1vw,13px)] text-[#dcd6cd]">Make this moment extraordinary.</p>
          <Brand compact />
        </div>
        <button
          className="inline-flex min-h-10 items-center justify-center gap-[18px] border border-lodge-gold/70 bg-[#211b15]/80 px-[15px] font-mono text-[7px] tracking-[.12em] text-lodge-cream transition hover:border-lodge-highlight hover:bg-lodge-gold/30"
          type="button"
          onClick={() => dialogRef.current?.close()}
        >
          <span>BACK TO COUNTDOWN</span>
          <span className="text-[13px]" aria-hidden="true">↗</span>
        </button>
      </div>
    </dialog>
  );
}
