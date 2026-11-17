// Reference note:
// (Nielsen, 2024) says the app should speak the user's language, so I seeded the menu with real
// South African dishes and Rands. The chef sees a full menu on the very first launch.

import type { MenuItem } from '../types';

// These ids are fixed so the seed data always looks the same.
export const seedMenuItems: MenuItem[] = [
  {
    id: 'seed-1',
    dishName: 'Chakalaka and Pap Bites',
    description: 'Crispy pap squares topped with spicy chakalaka and a spoon of sour cream.',
    course: 'Starter',
    price: 65,
  },
  {
    id: 'seed-2',
    dishName: 'Butternut and Ginger Soup',
    description: 'Slow roasted butternut blended with ginger and finished with a little cream.',
    course: 'Starter',
    price: 55,
  },
  {
    id: 'seed-3',
    dishName: 'Boerewors Roll',
    description: 'Grilled farm style sausage in a soft roll with tomato relish and mustard.',
    course: 'Starter',
    price: 60,
  },
  {
    id: 'seed-4',
    dishName: 'Bobotie with Yellow Rice',
    description: 'Spiced beef bake with a creamy egg topping, served with yellow rice and raisins.',
    course: 'Main',
    price: 145,
  },
  {
    id: 'seed-5',
    dishName: 'Braised Lamb Shank',
    description: 'Lamb shank cooked slowly in red wine and herbs, served with mashed potato.',
    course: 'Main',
    price: 225,
  },
  {
    id: 'seed-6',
    dishName: 'Chicken Bunny Chow',
    description: 'Half a loaf filled with mild chicken curry and served with carrot salad.',
    course: 'Main',
    price: 120,
  },
  {
    id: 'seed-7',
    dishName: 'Grilled Snoek and Slap Chips',
    description: 'Line fish grilled with an apricot glaze, served with vinegar slap chips.',
    course: 'Main',
    price: 165,
  },
  {
    id: 'seed-8',
    dishName: 'Malva Pudding',
    description: 'Warm caramel sponge served with homemade vanilla custard.',
    course: 'Dessert',
    price: 65,
  },
  {
    id: 'seed-9',
    dishName: 'Milk Tart',
    description: 'Creamy cinnamon tart on a buttery biscuit base, cut into generous slices.',
    course: 'Dessert',
    price: 55,
  },
  {
    id: 'seed-10',
    dishName: 'Peppermint Crisp Tart',
    description: 'Layered caramel and cream tart finished with crushed peppermint chocolate.',
    course: 'Dessert',
    price: 60,
  },
];
