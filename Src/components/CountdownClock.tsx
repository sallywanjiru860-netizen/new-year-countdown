import type { CountdownSnapshot } from '../lib/countdown';

type CountdownClockProps = {
  countdown: CountdownSnapshot;
};

const timeUnits = [
  { key: 'days', label: 'DAYS', width: 3 },
  { key: 'hours', label: 'HOURS', width: 2 },
  { key: 'minutes', label: 'MINUTES', width: 2 },
  { key: 'seconds', label: 'SECONDS', width: 2 },
] as const;

export function CountdownClock({ countdown }: CountdownClockProps) {
  const isFinalMinute =
    countdown.days === 0 &&
    countdown.hours === 0 &&
    (countdown.minutes === 0 || (countdown.minutes === 1 && countdown.seconds === 0));

  return (
    <section
      className="relative isolate w-full max-w-[620px] justify-self-end"
      aria-label={`Time remaining until New Year ${countdown.year} in East Africa`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 600 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M300 392C260 366 35 246 35 132 35 54 96 10 175 18c55 5 99 37 125 75 26-38 70-70 125-75 79-8 140 36 140 114 0 114-225 234-265 260Z"
          fill="rgba(20,19,18,0.48)"
          stroke="rgba(196,124,43,0.55)"
          strokeWidth="2"
        />
      </svg>
      <div className="relative z-10 px-[clamp(38px,6.5vw,68px)] pt-[clamp(58px,7vw,72px)] pb-[clamp(48px,6vw,62px)] max-[767px]:px-[34px] max-[767px]:pt-[52px] max-[767px]:pb-[44px] max-[410px]:px-[25px] max-[410px]:pt-[42px] max-[410px]:pb-[34px] [@media(max-height:410px)]:px-[18px] [@media(max-height:410px)]:pt-[30px] [@media(max-height:410px)]:pb-[25px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="m-0 font-mono text-[clamp(16px,1.7vw,21px)] font-extrabold tracking-[.1em] text-[#fff7e6] [text-shadow:0_2px_8px_rgba(0,0,0,0.95)] max-[767px]:text-[15px] max-[410px]:text-[13px]">COUNTDOWN TO</p>
            <p className="mb-0 mt-[7px] font-display text-[clamp(48px,5.5vw,72px)] font-bold leading-none text-lodge-cream [text-shadow:0_3px_12px_rgba(0,0,0,0.85)] max-[767px]:text-[42px] max-[620px]:text-[36px] max-[410px]:mt-[3px] max-[410px]:text-[30px] [@media(max-height:410px)]:mt-0 [@media(max-height:410px)]:text-[25px]">{countdown.year}</p>
          </div>
          <span className="inline-flex items-center gap-[7px] border border-lodge-gold/40 px-[10px] py-2 font-mono text-[7px] tracking-[.12em] text-lodge-highlight">
            <span className="h-[6px] w-[6px] rounded-full bg-lodge-highlight shadow-[0_0_10px_rgba(240,170,86,0.72)]" />
            LIVE
          </span>
        </div>

        <div className="my-[clamp(20px,3.8vh,34px)] grid grid-cols-4 max-[767px]:my-[17px] max-[620px]:my-[14px] max-[410px]:my-[9px] [@media(max-height:410px)]:my-[3px]">
          {timeUnits.map(({ key, label, width }) => (
            <div className="flex min-w-0 flex-col items-center gap-[9px] px-1 max-[410px]:gap-1 [@media(max-height:410px)]:gap-[2px] [&+div]:border-l [&+div]:border-[#e6dfd5]/20" key={key}>
              <span
                className={`font-mono text-[clamp(29px,4.7vw,60px)] font-bold leading-none tracking-[-.1em] tabular-nums text-[#fff9ed] [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] max-[767px]:text-[clamp(26px,8vw,38px)] max-[620px]:text-[clamp(24px,5vh,38px)] max-[410px]:text-2xl [@media(max-height:410px)]:text-[20px] ${isFinalMinute ? 'animate-countdown-bounce motion-reduce:animate-none' : ''}`}
                key={isFinalMinute ? countdown.seconds : 'idle'}
              >
                {String(countdown[key]).padStart(width, '0')}
              </span>
              <span className="whitespace-nowrap font-mono text-[clamp(12px,1.2vw,15px)] font-bold tracking-[.08em] text-[#fff7e6] [text-shadow:0_1px_6px_rgba(0,0,0,0.9)] max-[767px]:text-[11px] max-[410px]:text-[9px] max-[767px]:tracking-[.04em]">{label}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-[9px] font-mono text-[7px] tracking-[.12em] text-[#dcd6cd]">
          <span className="text-sm leading-none text-lodge-highlight" aria-hidden="true">⌖</span>
          <span>AFRICA / NAIROBI</span>
          <span className="h-px flex-1 bg-[#dfd7bb2b]" />
          <span className="whitespace-nowrap text-lodge-highlight">UTC+3</span>
        </div>
      </div>
    </section>
  );
}
