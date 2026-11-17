// Reference note:
// The heuristics article (Nielsen, 2024) reminded me that consistency matters, so every screen
// takes its colours and font sizes from this one file instead of hard coding values.

import type { Course, CourseFilter } from '../types';

export const COLORS = {
  primary: '#1D4ED8',
  darkBlue: '#1E3A8A',
  lightBlue: '#EFF6FF',
  red: '#DC2626',
  white: '#FFFFFF',
  text: '#1F2937',
  muted: '#6B7280',
  border: '#DBEAFE',
};

// One font scale for the whole app so headings and body text stay the same size everywhere.
export const FONT = {
  small: 12,
  body: 14,
  medium: 16,
  title: 22,
  heading: 26,
};

export const COURSES: Course[] = ['Starter', 'Main', 'Dessert'];

export const COURSE_FILTERS: CourseFilter[] = ['All', ...COURSES];

export const STORAGE_KEY = 'chefs-menu-items';

export const RESTAURANT_NAME = "Christoffel's Restaurant";
