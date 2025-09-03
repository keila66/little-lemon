import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native'
import { useFonts } from 'expo-font'
import 'react-native-reanimated'

import { default as LittleLemonFooter } from '@/components/LittleLemonFooter'
import LittleLemonHeader from '@/components/LittleLemonHeader'
import { useColorScheme } from '@/hooks/useColorScheme'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function RootLayout() {
  const colorScheme = useColorScheme()
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  })

  if (!loaded) {
    // Async font loading only occurs in development.
    return null
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SafeAreaView style={{ flex: 1, justifyContent: 'space-between' }}>
        <LittleLemonHeader />
        <LittleLemonFooter />
      </SafeAreaView>
    </ThemeProvider>
  )
}
