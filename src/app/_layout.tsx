import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '@/store/AppContext';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerTitleAlign: 'center' }}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="parametres" options={{ title: 'Paramètres' }} />
          <Stack.Screen
            name="saisie"
            options={{ title: 'Ajouter un aliment', presentation: 'modal' }}
          />
          <Stack.Screen name="historique" options={{ title: 'Historique' }} />
          <Stack.Screen name="jour/[date]" options={{ title: 'Journal' }} />
        </Stack>
      </AppProvider>
    </SafeAreaProvider>
  );
}
