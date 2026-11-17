// Reference note:
// The edit screen opens from the stack, so I used the native stack screen props from the getting
// started guide (React Navigation, 2026a). The form is pre-filled with the saved dish and uses the
// same validation before the update is allowed (Nielsen, 2024).

import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { EmptyState } from '../components/EmptyState';
import { MenuItemForm } from '../components/MenuItemForm';
import { ScreenHeader } from '../components/ScreenHeader';
import { COLORS } from '../constants';
import { useMenu } from '../hooks/useMenu';
import type { MenuItemInput, RootStackParamList } from '../types';

type EditMenuItemScreenProps = NativeStackScreenProps<RootStackParamList, 'EditMenuItem'>;

export function EditMenuItemScreen({ navigation, route }: EditMenuItemScreenProps) {
  const { menuItems, updateMenuItem } = useMenu();
  const dish = menuItems.find((item) => item.id === route.params.itemId);

  if (dish === undefined) {
    return (
      <View style={styles.screen}>
        <ScreenHeader title="Edit Menu Item" onBack={() => navigation.goBack()} />
        <EmptyState
          title="Dish not found"
          message="This dish may have been deleted. Go back to the menu and check the list."
          actionLabel="Back to the menu"
          onAction={() => navigation.goBack()}
        />
      </View>
    );
  }

  const dishId = dish.id;

  function handleSave(item: MenuItemInput) {
    updateMenuItem(dishId, item);
    navigation.goBack();
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader
        title="Edit Menu Item"
        subtitle={dish.dishName}
        onBack={() => navigation.goBack()}
      />
      <MenuItemForm initialItem={dish} submitLabel="Save Changes" onSubmit={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.lightBlue,
  },
});
