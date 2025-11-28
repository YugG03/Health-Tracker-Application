// src/utils/streak.ts
// Utility functions to compute habit streaks from an array of completed dates (ISO strings)

export function isoDate(d: Date): string {
  // Returns a date in YYYY-MM-DD format
  return d.toISOString().slice(0, 10);
}

export interface Streaks {
  current: number; // streak ending today
  longest: number;  // longest streak ever
  total: number;    // total completed days
}

export function calcStreak(completedDates: string[]): Streaks {
  if (!completedDates || completedDates.length === 0) {
    return { current: 0, longest: 0, total: 0 };
  }

  // Remove duplicates and sort dates ascending
  const set = new Set(completedDates);
  const dates = Array.from(set).sort();

  // -----------------------------
  // Compute longest streak
  // -----------------------------
  let longest = 0;
  let streak = 1;

  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const cur = new Date(dates[i]);
    const diffDays = (cur.getTime() - prev.getTime()) / (1000 * 3600 * 24);

    if (diffDays === 1) {
      streak++;
    } else {
      if (streak > longest) longest = streak;
      streak = 1;
    }
  }

  if (streak > longest) longest = streak;

  // -----------------------------
  // Compute current streak (ending today)
  // -----------------------------
  let current = 0;
  let d = new Date();

  while (true) {
    const s = isoDate(d);
    if (set.has(s)) {
      current++;
      d.setDate(d.getDate() - 1);
    } else break;
  }

  // -----------------------------
  // Return result
  // -----------------------------
  return { current, longest, total: set.size };
}
