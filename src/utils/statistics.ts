// Reference note:
// I used the Array.prototype.reduce guide (MDN Web Docs, 2026b) to add up the prices for the
// averages and to pick out the most expensive and cheapest dish.

import { COURSES } from '../constants';
import type { Course, MenuItem } from '../types';

export interface MenuStatistics {
  total: number;
  perCourse: Record<Course, number>;
  averagePrice: number;
  averagePerCourse: Record<Course, number>;
  mostExpensive: MenuItem | null;
  cheapest: MenuItem | null;
}

function averagePrice(items: MenuItem[]): number {
  if (items.length === 0) {
    return 0;
  }

  const total = items.reduce((sum, item) => sum + item.price, 0);
  return total / items.length;
}

export function getMenuStatistics(items: MenuItem[]): MenuStatistics {
  const perCourse: Record<Course, number> = { Starter: 0, Main: 0, Dessert: 0 };
  const totalPerCourse: Record<Course, number> = { Starter: 0, Main: 0, Dessert: 0 };
  const averagePerCourse: Record<Course, number> = { Starter: 0, Main: 0, Dessert: 0 };

  // I loop once over the whole menu and fill in both the counts and the price totals.
  items.forEach((item) => {
    perCourse[item.course] = perCourse[item.course] + 1;
    totalPerCourse[item.course] = totalPerCourse[item.course] + item.price;
  });

  COURSES.forEach((course) => {
    if (perCourse[course] > 0) {
      averagePerCourse[course] = totalPerCourse[course] / perCourse[course];
    }
  });

  const mostExpensive = items.reduce<MenuItem | null>((best, item) => {
    if (best === null || item.price > best.price) {
      return item;
    }
    return best;
  }, null);

  const cheapest = items.reduce<MenuItem | null>((best, item) => {
    if (best === null || item.price < best.price) {
      return item;
    }
    return best;
  }, null);

  return {
    total: items.length,
    perCourse,
    averagePrice: averagePrice(items),
    averagePerCourse,
    mostExpensive,
    cheapest,
  };
}
