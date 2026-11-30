/**
 * Text of the countdown, or null once the workshop is over.
 * Days are calendar days of the visitor. The last 48 hours before the paper deadline are counted in hours,
 * up to the end of the deadline day Anywhere on Earth (UTC-12).
 */
const DAY = 86_400_000;
const HOUR = 3_600_000;
const days = (from: Date, iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) / DAY);
};
const count = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;

export function countdown(now: Date, deadline: string, workshop: string): string | null {
  const left = Date.parse(`${deadline}T23:59:59-12:00`) - now.getTime();
  if (left > 0) {
    if (left < HOUR) return 'less than one hour until the paper deadline';
    return `${left < 2 * DAY ? count(Math.floor(left / HOUR), 'hour') : count(days(now, deadline), 'day')} until the paper deadline`;
  }
  const n = days(now, workshop);
  if (n > 0) return `${count(n, 'day')} until the workshop`;
  return n === 0 ? 'the workshop is today' : null;
}
