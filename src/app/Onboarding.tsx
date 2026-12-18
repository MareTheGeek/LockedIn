import { useCallback, useRef } from 'react'
import { StatusBar, TouchableOpacity, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import BottomSheet, {
  BottomSheetRefProps,
} from '../components/modal/BottomSheet'
import AddSets from '../components/modal/AddSets'

const Onboarding = () => {
  const ref = useRef<BottomSheetRefProps>(null)

  const onPress = useCallback(() => {
    const isActive = ref?.current?.isActive()
    isActive
      ? ref?.current?.scrollTo(0)
      : ref?.current?.scrollTo(ref?.current?.MAX_TRANSLATE_Y)
  }, [])
  return (
    <GestureHandlerRootView className='flex-1'>
      <View className='flex-1 bg-primary items-center justify-center'>
        <StatusBar />
        <TouchableOpacity
          className='h-16 rounded-full aspect-square bg-accent-2'
          onPress={onPress}
        />
      </View>
      <BottomSheet ref={ref}>
        <AddSets />
      </BottomSheet>
    </GestureHandlerRootView>
  )
}

export default Onboarding
