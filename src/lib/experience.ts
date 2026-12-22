import { useCurrentMonth } from './today';

/** Month each career started, as YYYY-MM. */
export const careerStart = {
  alex: '2021-11',
  paul: '2018-12',
  madalina: '2018-12',
  denis: '2023-12',
};

const months = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + month;
};

/** Full years since start. */
export function useYearsSince(start: string) {
  return Math.floor((months(useCurrentMonth()) - months(start)) / 12);
}
