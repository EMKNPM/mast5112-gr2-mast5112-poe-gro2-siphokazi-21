# Chef's Menu — MAST5112 Part 3

**Siphokazi Nozibusiso** · ST10530695
MAST5112 Mobile App Scripting · Mr F. Ngema · 17 November 2026

A small React Native app for Christoffel's Restaurant. The chef can see the whole menu, add a dish,
edit it, delete it, search for it, filter it by course and read the numbers on a statistics tab.
The menu is saved on the device, so it is still there when the app is opened again [4].

This file is the write-up. Every part of the brief has one screenshot taken on the web build at
390 by 844 and a short note about what it shows and which source it came from [1].

## 1. The menu tab

<img src="docs/images/menu.png" width="300" alt="Menu tab with the search bar, course chips and ten dishes">

The app opens here. The three tabs sit at the bottom, so the chef moves between Menu, Add and
Statistics without looking for a menu [2][3]. The list is a `FlatList` with a key extractor and an
empty component, so it stays quick as the menu grows [7], and each card uses the same `View` and
`Text` layout [6]. The menu itself is one `useState` value that is loaded once with `useEffect`
and saved again after every change [10][11].

## 2. Adding, editing and deleting

<img src="docs/images/add.png" width="300" alt="Add menu item form with dish name, description, course and price">

Four fields: dish name, description, course and price, and the course list is a `Picker` [5]. The
input boxes are `TextInput` [8] and the buttons are `Pressable` [9]. Nothing is saved until all
four fields pass, and the message appears under the field that needs fixing instead of in a popup,
which is the error prevention and feedback part of the usability article [1]. Editing opens the same
form with the saved values already filled in, and delete asks before it removes anything.

## 3. Search and filter

<img src="docs/images/search.png" width="300" alt="Menu filtered to one dish after typing malva">

Typing "malva" leaves only Malva Pudding and the count drops to 1 of 10. The search word is checked
against the name and the description with `Array.prototype.filter` [12]. The four chips (All,
Starter, Main Course, Dessert) filter by course and work together with the search word, and the
pressed state comes from `Pressable` [9][12]. "Clear filters" empties the search box and the course
at once, and the empty state uses the same button.

## 4. Statistics

<img src="docs/images/stats.png" width="300" alt="Statistics tab with totals, dishes per course, averages and the price range">

Total dishes, average price, dishes per course, average price per course and the price range. All
the numbers come from one helper that totals the prices with `Array.prototype.reduce` [13], and
every amount is formatted with `Intl.NumberFormat` so it reads R 101.50 and not 101.5 [14]. A course
with no dishes shows a dash instead of R 0.00.

## 5. Two problems that only showed up in the browser

Both of these compiled and bundled without a warning and only appeared when the app was running.

**Delete did nothing on the web.** `Alert.alert` has no implementation in react-native-web, so the
confirmation never appeared and the dish was never removed. The delete button now calls
`window.confirm` on the web and keeps the native alert on a phone.

**The tab bar showed triangles.** The tabs read "▼ Menu", "▼ Add" and "▼ Statistics", because the
navigator fell back to a placeholder icon when no icon set is installed [3]. The app still does not
use an icon library, so the tabs are plain text now.

## 6. Running the app

```bash
npm install
npm run web
```

## References

1. **Nielsen, J., 2024.** *10 Usability Heuristics for User Interface Design*. [online] Nielsen Norman Group. Available at: <https://www.nngroup.com/articles/ten-usability-heuristics/> [Accessed 17 November 2026].
   Used in: `src/utils/validation.ts`, `src/components/FeedbackBanner.tsx`, `src/components/EmptyState.tsx`, `src/components/MenuItemForm.tsx`, `src/screens/AddMenuItemScreen.tsx`, `src/screens/EditMenuItemScreen.tsx`, `src/data/seedMenuItems.ts`, `src/types/index.ts`, `src/constants/index.ts`.

2. **React Navigation, 2026a.** *Getting started*. [online] React Navigation. Available at: <https://reactnavigation.org/docs/getting-started> [Accessed 17 November 2026].
   Used in: `App.tsx`, `src/navigation/AppNavigator.tsx`, `src/screens/EditMenuItemScreen.tsx`.

3. **React Navigation, 2026b.** *Bottom Tabs Navigator*. [online] React Navigation. Available at: <https://reactnavigation.org/docs/bottom-tab-navigator> [Accessed 17 November 2026].
   Used in: `src/navigation/AppNavigator.tsx`, `src/screens/AddMenuItemScreen.tsx`.

4. **Expo, 2026a.** *@react-native-async-storage/async-storage*. [online] Expo Documentation. Available at: <https://docs.expo.dev/versions/latest/sdk/async-storage/> [Accessed 17 November 2026].
   Used in: `src/utils/storage.ts`, `src/hooks/useMenu.tsx`.

5. **@react-native-picker/picker, 2026.** *Picker*. [online] GitHub. Available at: <https://github.com/react-native-picker/picker> [Accessed 17 November 2026].
   Used in: `src/components/MenuItemForm.tsx`.

6. **Meta Platforms, Inc., 2026a.** *Core Components and Native Components*. [online] React Native. Available at: <https://reactnative.dev/docs/intro-react-native-components> [Accessed 17 November 2026].
   Used in: `src/components/ScreenHeader.tsx`, `src/components/MenuItemCard.tsx`, `src/components/StatCard.tsx`.

7. **Meta Platforms, Inc., 2026b.** *FlatList*. [online] React Native. Available at: <https://reactnative.dev/docs/flatlist> [Accessed 17 November 2026].
   Used in: `src/screens/MenuListScreen.tsx`.

8. **Meta Platforms, Inc., 2026c.** *TextInput*. [online] React Native. Available at: <https://reactnative.dev/docs/textinput> [Accessed 17 November 2026].
   Used in: `src/components/SearchBar.tsx`, `src/components/FormField.tsx`.

9. **Meta Platforms, Inc., 2026d.** *Pressable*. [online] React Native. Available at: <https://reactnative.dev/docs/pressable> [Accessed 17 November 2026].
   Used in: `src/components/AppButton.tsx`, `src/components/CourseFilter.tsx`.

10. **Meta Platforms, Inc., 2026e.** *useState*. [online] React. Available at: <https://react.dev/reference/react/useState> [Accessed 17 November 2026].
    Used in: `src/hooks/useMenu.tsx`.

11. **Meta Platforms, Inc., 2026f.** *useEffect*. [online] React. Available at: <https://react.dev/reference/react/useEffect> [Accessed 17 November 2026].
    Used in: `src/hooks/useMenu.tsx`.

12. **MDN Web Docs, 2026a.** *Array.prototype.filter()*. [online] MDN Web Docs. Available at: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter> [Accessed 17 November 2026].
    Used in: `src/screens/MenuListScreen.tsx`.

13. **MDN Web Docs, 2026b.** *Array.prototype.reduce()*. [online] MDN Web Docs. Available at: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce> [Accessed 17 November 2026].
    Used in: `src/utils/statistics.ts`, `src/screens/StatisticsScreen.tsx`.

14. **MDN Web Docs, 2026c.** *Intl.NumberFormat() constructor*. [online] MDN Web Docs. Available at: <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat> [Accessed 17 November 2026].
    Used in: `src/utils/format.ts`, `src/screens/StatisticsScreen.tsx`.
