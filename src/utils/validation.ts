// Reference note:
// The first usability heuristic (Nielsen, 2024) is about preventing errors, so the form checks
// every field before anything is saved and explains exactly what has to be fixed.

import type { MenuItemFormErrors, MenuItemFormValues } from '../types';

// I allow whole numbers like 85 and decimals like 85.5 or 85.50, but nothing else.
const PRICE_PATTERN = /^\d+(\.\d{1,2})?$/;

export function validateMenuItem(values: MenuItemFormValues): MenuItemFormErrors {
  const errors: MenuItemFormErrors = {};

  const dishName = values.dishName.trim();
  const description = values.description.trim();
  const priceText = values.price.trim();

  if (dishName.length === 0) {
    errors.dishName = 'Please enter the dish name.';
  } else if (dishName.length < 2) {
    errors.dishName = 'The dish name needs at least 2 characters.';
  }

  if (description.length === 0) {
    errors.description = 'Please add a short description of the dish.';
  } else if (description.length < 10) {
    errors.description = 'The description needs at least 10 characters.';
  }

  if (values.course === '') {
    errors.course = 'Please choose a course for this dish.';
  }

  if (priceText.length === 0) {
    errors.price = 'Please enter a price.';
  } else if (!PRICE_PATTERN.test(priceText)) {
    errors.price = 'Use numbers only, with up to 2 decimals (for example 85 or 85.50).';
  } else if (Number(priceText) <= 0) {
    errors.price = 'The price must be more than R 0.00.';
  }

  return errors;
}

export function hasFormErrors(errors: MenuItemFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
