import { icons } from '@/constants/icons'
import { MainButtonProps } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Pressable, Text, View } from 'react-native'

const MainButton = ({ enabled, buttonFn }: MainButtonProps) => {
  return enabled ? (
    <Pressable onPress={buttonFn} className='main-button main-button-enabled'>
      <View></View>
      <Text className='main-button-text text-secondary'>Start Workout</Text>

      <View className='w-14 h-14 items-center justify-center bg-secondary'>
        <Image
          source={icons.buttonGo}
          contentFit='contain'
          style={{ width: 24, height: 24 }}
        />
      </View>
    </Pressable>
  ) : (
    <Pressable className='main-button main-button-disabled'>
      <View></View>
      <Text className='main-button-text text-disabled-1'>Start Workout</Text>

      <View className='w-14 h-14 items-center justify-center bg-disabled-1'>
        <Image
          source={icons.buttonGo}
          contentFit='contain'
          style={{ width: 24, height: 24 }}
        />
      </View>
    </Pressable>
  )
}

export default MainButton
