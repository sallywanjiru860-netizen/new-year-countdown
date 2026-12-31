export type CountdownSnapshot = {
  year: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const EAST_AFRICA_TIMEZONE = 'Africa/Nairobi';
const EAST_AFRICA_OFFSET_MS = 3 * 60 * 60 * 1000;

export function getEastAfricaYear(date: Date): number {
  const yearPart = new Intl.DateTimeFormat('en', {
    timeZone: EAST_AFRICA_TIMEZONE,
    year: 'numeric',
  })
    .formatToParts(date)
    .find((part) => part.type === 'year');

  if (!yearPart) {
    throw new Error('Unable to determine the current year in East Africa.');
  }

  return Number(yearPart.value);
}

function getNewYearTimestamp(year: number): number {
  return Date.UTC(year, 0, 1) - EAST_AFRICA_OFFSET_MS;
}

export function getCountdownSnapshot(date: Date): CountdownSnapshot {
  const year = getEastAfricaYear(date) + 1;
  const secondsLeft = Math.max(0, Math.floor((getNewYearTimestamp(year) - date.getTime()) / 1000));

  return {
    year,
    days: Math.floor(secondsLeft / 86_400),
    hours: Math.floor((secondsLeft % 86_400) / 3_600),
    minutes: Math.floor((secondsLeft % 3_600) / 60),
    seconds: secondsLeft % 60,
  };
}
