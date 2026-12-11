import '@/global.css'
import { Stack } from 'expo-router'
import { styled } from 'nativewind'
import { Text, View } from 'react-native'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

const SafeAreaView = styled(RNSafeAreaView)

export default function RootLayout() {
  return (
      <Stack screenOptions={{ headerShown: false }} />
  )
}
