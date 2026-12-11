import { icons } from '@/constants/icons'
import { CheckBoxProps, Exercise } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Text, TouchableOpacity } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

const SelectedExerciseTag = ({
  id,
  name,
  checked,
  onChange,
  disabled = false,
}: Exercise & CheckBoxProps) => {
  return (
    <Animated.View
      entering={FadeIn.delay(100)}
      exiting={FadeOut.delay(100)}
    
      className='bg-secondary py-[6px] px-2 rounded-[2px] flex-row justify-center items-center transition-all'
    >
      <Text className='font-bebas text-[24px] pt-[2px] text-primary mr-3'>
        {name}
      </Text>
      <TouchableOpacity
        className='justify-center items-center w-4 h-4'
        onPress={() => !disabled && onChange(!checked)}
      >
        <Image
          source={icons.close2}
          contentFit='contain'
          style={{ width: 14, height: 14 }}
        />
      </TouchableOpacity>
    </Animated.View>
  )
}

export default SelectedExerciseTag
