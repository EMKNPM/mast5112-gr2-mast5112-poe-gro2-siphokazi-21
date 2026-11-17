// Reference note:
// I followed the Intl.NumberFormat guide (MDN Web Docs, 2026c) to show prices with two decimals.
// I format the number with dots first and then put the R in front, because the chef expects R 85.00.

const priceFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(price: number): string {
  return `R ${priceFormatter.format(price)}`;
}

// The brief calls the middle course "Main Course", so that is the label the chef sees. The saved
// value stays "Main" so the menu already in storage does not have to be rewritten.
export function formatCourseLabel(course: string): string {
  return course === 'Main' ? 'Main Course' : course;
}
