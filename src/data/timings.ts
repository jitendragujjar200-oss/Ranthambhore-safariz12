export interface SeasonTiming {
  months: string;
  label: string;
  morning: string;
  evening: string;
}

export const SEASON_TIMINGS: SeasonTiming[] = [
  { months: 'Oct – Nov', label: 'Autumn Opening', morning: '~6:30 – 10:00 AM', evening: '~2:30 – 6:00 PM' },
  { months: 'Dec – Jan', label: 'Winter', morning: '~7:00 – 10:30 AM', evening: '~2:00 – 5:30 PM' },
  { months: 'Feb – Mar', label: 'Late Winter', morning: '~6:30 – 10:00 AM', evening: '~2:30 – 6:00 PM' },
  { months: 'Apr – Jun', label: 'Summer', morning: '~6:00 – 9:30 AM', evening: '~3:00 – 6:30 PM' },
];

export const OPEN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Oct', 'Nov', 'Dec'];
export const CLOSED_MONTHS = ['Jul', 'Aug', 'Sep'];
