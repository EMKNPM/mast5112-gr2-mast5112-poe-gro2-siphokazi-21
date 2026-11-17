// Reference note:
// The bottom tabs guide (React Navigation, 2026b) shows Tab.Navigator and Tab.Screen, and the
// getting started guide (React Navigation, 2026a) explains how the stack and tabs fit together. The
// loading screen is my own addition so the chef never sees an empty menu for a second.

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT } from '../constants';
import { useMenu } from '../hooks/useMenu';
import { AddMenuItemScreen } from '../screens/AddMenuItemScreen';
import { EditMenuItemScreen } from '../screens/EditMenuItemScreen';
import { MenuListScreen } from '../screens/MenuListScreen';
import { StatisticsScreen } from '../screens/StatisticsScreen';
import type { MainTabParamList, RootStackParamList } from '../types';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        // No icons on purpose, so the tab bar stays plain text and no placeholder triangle shows.
        tabBarIcon: () => null,
      }}
    >
      <Tab.Screen name="Menu" component={MenuListScreen} />
      <Tab.Screen name="Add" component={AddMenuItemScreen} />
      <Tab.Screen name="Statistics" component={StatisticsScreen} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { isLoading } = useMenu();

  // While AsyncStorage is opening the saved menu I show a simple loading screen.
  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.white} />
        <Text style={styles.loadingText}>Loading your menu...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: styles.stackContent,
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="EditMenuItem" component={EditMenuItemScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopColor: COLORS.border,
    paddingTop: 6,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  stackContent: {
    backgroundColor: COLORS.lightBlue,
  },
  loading: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: COLORS.white,
    fontSize: FONT.medium,
    fontWeight: '600',
  },
});
