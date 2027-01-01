import { icons } from '@/constants/icons'
import { MainButtonProps } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Pressable, Text, View } from 'react-native'

const MainButton = ({ enabled, onPress }: MainButtonProps) => {
  return enabled ? (
    <View className='bg-secondary rounded-[2px] h-14'>
      <Pressable onPress={onPress} className='main-button main-button-enabled'>
        <View className='flex-1 items-center'>
          <Text className='main-button-text text-secondary'>Start Workout</Text>
        </View>

        <View className='w-14 h-14 items-center justify-center bg-secondary'>
          <Image
            source={icons.buttonGo}
            contentFit='contain'
            style={{ width: 24, height: 24 }}
          />
        </View>
      </Pressable>
    </View>
  ) : (
    <View className='bg-disabled-1 rounded-[2px] h-14'>
      <Pressable className='main-button main-button-disabled'>
        <View className='flex-1 items-center'>
          <Text className='text-4xl text-disabled-1 font-bebas-bold pt-1'>
            Start Workout
          </Text>
        </View>

        <View className='w-14 h-14 items-center justify-center bg-disabled-1'>
          <Image
            source={icons.buttonGo}
            contentFit='contain'
            style={{ width: 24, height: 24 }}
          />
        </View>
      </Pressable>
    </View>
  )
}

export default MainButton
