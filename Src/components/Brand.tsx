type BrandProps = {
  compact?: boolean;
};

function flameLetters(text: string) {
  return Array.from(text).map((letter, index) => (
    <span
      className="inline-block animate-brand-flame motion-reduce:animate-none"
      key={`${text}-${index}`}
      style={{ animationDelay: `${index * 75}ms` }}
    >
      {letter === ' ' ? '\u00a0' : letter}
    </span>
  ));
}

export function Brand({ compact = false }: BrandProps) {
  return (
    <span className={`inline-flex items-center text-left ${compact ? 'mt-[clamp(15px,3vh,28px)] gap-2 opacity-90' : ''}`}>
      {compact && (
        <svg
          className="w-[25px] shrink-0 stroke-lodge-gold [stroke-width:1]"
          viewBox="0 0 42 42"
          fill="none"
          aria-hidden="true"
        >
          <path d="M21 2.5 24.9 16l13.6 5-13.6 5L21 39.5 17.1 26 3.5 21l13.6-5L21 2.5Z" />
          <circle cx="21" cy="21" r="3.3" className="fill-lodge-gold stroke-none" />
        </svg>
      )}
      <span className={`font-semibold leading-none ${compact ? 'grid gap-1 text-[8px] tracking-[.17em]' : 'whitespace-nowrap text-[clamp(14px,3vw,36px)] italic tracking-[.06em]'}`}>
        {!compact && <span className="sr-only">SAWELA CAPELLA LODGE</span>}
        <span className={!compact ? 'animate-brand-glow motion-reduce:animate-none' : ''} aria-hidden={!compact}>
          {compact ? 'SAWELA CAPELLA' : flameLetters('SAWELA CAPELLA LODGE')}
        </span>
      </span>
    </span>
  );
}
