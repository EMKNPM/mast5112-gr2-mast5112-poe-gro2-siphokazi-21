// Reference note:
// After a save the chef gets a blue banner and lands back on the menu, which is the feedback the
// usability article asks for (Nielsen, 2024). I move between the tabs with the navigation prop from
// the bottom tabs guide (React Navigation, 2026b).

import { StyleSheet, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { MenuItemForm } from '../components/MenuItemForm';
import { ScreenHeader } from '../components/ScreenHeader';
import { COLORS } from '../constants';
import { useMenu } from '../hooks/useMenu';
import type { MainTabParamList, MenuItemInput } from '../types';

type AddMenuItemScreenProps = BottomTabScreenProps<MainTabParamList, 'Add'>;

export function AddMenuItemScreen({ navigation }: AddMenuItemScreenProps) {
  const { addMenuItem } = useMenu();

  function handleSave(item: MenuItemInput) {
    addMenuItem(item);
    navigation.navigate('Menu');
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Add Menu Item" subtitle="A new dish for the menu" />
      <MenuItemForm submitLabel="Save Menu Item" onSubmit={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.lightBlue,
  },
});
