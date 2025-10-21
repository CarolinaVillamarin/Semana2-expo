import { TabNavigator } from '../src/navigation/TabNavigator';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <>
      <TabNavigator />
      <StatusBar style="auto" />
    </>
  );
}
