// Reference note:
// I set up NavigationContainer as shown in the React Navigation getting started guide (React
// Navigation, 2026a), and wrapped everything in SafeAreaProvider so the blue header clears the notch.
// The menu state provider sits above the navigation so all three tabs read the same list.

import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MenuProvider } from './src/hooks/useMenu';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <MenuProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </MenuProvider>
    </SafeAreaProvider>
  );
}
