import { useEffect, useRef, useState } from 'react';
import { getCountdownSnapshot, getEastAfricaYear, type CountdownSnapshot } from '../lib/countdown';

export function useCountdown(onNewYear: (year: number) => void): CountdownSnapshot {
  const [countdown, setCountdown] = useState(() => getCountdownSnapshot(new Date()));
  const onNewYearRef = useRef(onNewYear);
  onNewYearRef.current = onNewYear;

  useEffect(() => {
    let currentYear = getEastAfricaYear(new Date());

    const update = (): void => {
      const now = new Date();
      const nextYear = getEastAfricaYear(now);

      if (nextYear > currentYear) {
        currentYear = nextYear;
        onNewYearRef.current(nextYear);
      }

      setCountdown(getCountdownSnapshot(now));
    };

    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return countdown;
}
