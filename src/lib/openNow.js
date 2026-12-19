// Pure opening-hours logic. No library, no React: all wall-clock reads use Intl with the given timezone.

const DAY_MINUTES = 24 * 60;
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const partsCache = new Map();
function formatter(timezone) {
  if (!partsCache.has(timezone)) {
    partsCache.set(timezone, new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }));
  }
  return partsCache.get(timezone);
}

export function zonedParts(now, timezone) {
  const parts = Object.fromEntries(formatter(timezone).formatToParts(now).map(({ type, value }) => [type, value]));
  return {
    day: WEEKDAYS.indexOf(parts.weekday),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

const minuteOf = (s) => {
  const [h, m] = String(s).split(':').map(Number);
  return h * 60 + m;
};

// A range ending at or before its start (or at 00:00) runs into the next day.
function rangesForDay(hours, day) {
  return (hours[day] || []).map(({ open, close }) => {
    const start = minuteOf(open);
    const endRaw = minuteOf(close);
    const end = endRaw <= start ? endRaw + DAY_MINUTES : endRaw;
    return { start, end };
  });
}

function findNext(hours, fromDay, fromMinutes) {
  for (let delta = 0; delta <= 7; delta += 1) {
    const day = (fromDay + delta) % 7;
    const ranges = rangesForDay(hours, day);
    for (let i = 0; i < ranges.length; i += 1) {
      const { start } = ranges[i];
      if (delta === 0 && start <= fromMinutes) continue;
      return {
        day,
        minutes: start,
        opensAt: { day, minutes: start },
        nextOpenDay: day,
      };
    }
  }
  return null;
}

/**
 * @returns {{ open: boolean, closesAt: object|null, opensAt: object|null, nextOpenDay: number|null }}
 * Times are returned as { day: 0..6 (Mon..Sun), minutes: minutes from local midnight }.
 * A range crossing local midnight has closesAt.minutes >= DAY_MINUTES.
 */
export function getOpenStatus(now, hours, timezone) {
  const { day, minutes } = zonedParts(now, timezone);

  // Check today and yesterday: a yesterday range may still be open after midnight.
  for (const [delta, ranges] of [
    [0, rangesForDay(hours, day)],
    [-1, rangesForDay(hours, (day + 6) % 7)],
  ]) {
    for (let i = 0; i < ranges.length; i += 1) {
      const { start, end } = ranges[i];
      const startAbs = delta === -1 ? start - DAY_MINUTES : start;
      const endAbs = delta === -1 ? end - DAY_MINUTES : end;
      const nowAbs = delta === -1 ? minutes + DAY_MINUTES : minutes;
      if (nowAbs >= startAbs && nowAbs < endAbs) {
        return {
          open: true,
          closesAt: { day, minutes: endAbs < DAY_MINUTES ? endAbs : endAbs - DAY_MINUTES },
          opensAt: null,
          nextOpenDay: day,
        };
      }
    }
  }

  const next = findNext(hours, day, minutes);
  return {
    open: false,
    closesAt: null,
    opensAt: next ? next.opensAt : null,
    nextOpenDay: next ? next.nextOpenDay : null,
  };
}

export default getOpenStatus;
