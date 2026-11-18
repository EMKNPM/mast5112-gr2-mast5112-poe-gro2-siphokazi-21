// Reference note:
// (Nielsen, 2024) says the app should stay simple and consistent, so I worked out which data
// belongs together first. All the dish fields live in one MenuItem type that the form, list and
// storage share.

export type Course = 'Starter' | 'Main' | 'Dessert';

export type CourseFilter = 'All' | Course;

export interface MenuItemInput {
  dishName: string;
  description: string;
  course: Course;
  price: number;
}

export interface MenuItem extends MenuItemInput {
  id: string;
}

// The form keeps the price as text because that is what TextInput gives us.
// It only becomes a number once validation passes.
export interface MenuItemFormValues {
  dishName: string;
  description: string;
  course: Course | '';
  price: string;
}

export interface MenuItemFormErrors {
  dishName?: string;
  description?: string;
  course?: string;
  price?: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  EditMenuItem: { itemId: string };
};

export type MainTabParamList = {
  Menu: undefined;
  Add: undefined;
  Statistics: undefined;
};
