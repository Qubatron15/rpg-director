import { Stack } from "expo-router";
import { store } from '@/store/store';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PaperProvider>
        {/* iOS 26+ makes the header transparent by default, and the screens would start under it. */}
        <Stack screenOptions={{ headerTransparent: false }}>
          <Stack.Screen name="index" options={{ title: 'Scenes' }} />
          <Stack.Screen name="scene-form" options={{ title: 'Add/Edit scene' }} />
          <Stack.Screen name="view-scene" />
        </Stack>
      </PaperProvider >
    </Provider >
  );
}
