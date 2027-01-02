import { useSyncExternalStore } from 'react';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { store } from '@/store/store';
import { Provider } from 'react-redux';
import { MD3DarkTheme, MD3LightTheme, PaperProvider, useTheme, type MD3Theme } from 'react-native-paper';

// Paper's adaptNavigationTheme doesn't accept Expo Router's theme type, and it would also change
// the font of the header title. The header (`card`) has the same color as the screen background.
const withPaperColors = (navigationTheme: typeof DefaultTheme, { colors }: MD3Theme) => ({
  ...navigationTheme,
  colors: {
    primary: colors.primary,
    background: colors.background,
    card: colors.background,
    text: colors.onSurface,
    border: colors.outlineVariant,
    notification: colors.error,
  },
});

const lightNavigationTheme = withPaperColors(DefaultTheme, MD3LightTheme);
const darkNavigationTheme = withPaperColors(DarkTheme, MD3DarkTheme);

const subscribeToNothing = () => () => { };

/** False only in the HTML prerendered for web and while React takes it over. */
const useIsHydrated = () => useSyncExternalStore(subscribeToNothing, () => true, () => false);

const ThemedStack = () => {
  const { dark } = useTheme();
  const isHydrated = useIsHydrated();

  // The prerendered HTML doesn't know the system setting, and React would keep its light colors in dark mode.
  if (!isHydrated) return null;

  return (
    <ThemeProvider value={dark ? darkNavigationTheme : lightNavigationTheme}>
      {/* iOS 26+ makes the header transparent by default, and the screens would start under it. */}
      <Stack screenOptions={{ headerTransparent: false }}>
        <Stack.Screen name="index" options={{ title: 'Scenes' }} />
        {/* The form replaces this title with "Add" or "Edit" and the scene name. */}
        <Stack.Screen name="scene-form" options={{ title: 'Scene' }} />
        <Stack.Screen name="view-scene" options={{ title: 'Scene' }} />
      </Stack>
    </ThemeProvider>
  );
};

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PaperProvider>
        <ThemedStack />
      </PaperProvider >
    </Provider >
  );
}
