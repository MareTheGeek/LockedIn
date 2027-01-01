import { icons } from '@/constants/icons'
import { CheckBoxProps } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Pressable, Text, View } from 'react-native'

const ExerciseListCheckBox = ({
  checked,
  onPress,
  exerciseName,
}: CheckBoxProps) => {
  return (
    <Pressable
      className='exercise-item'
      onPress={onPress}
      accessibilityRole='checkbox'
      accessibilityState={{ checked }}
    >
      <View
        className={`${checked ? 'bg-accent-1' : 'bg-primary'} exercise-item-checkbox`}
      >
        {checked && (
          <Image
            source={icons.checkbox}
            contentFit='contain'
            style={{ width: 10, height: 10 }}
          />
        )}
      </View>
      <Text className='font-bebas-bold text-[24px] pt-[2px] text-wrap max-w-[82%] '>
        {exerciseName}
      </Text>
    </Pressable>
  )
}

export default ExerciseListCheckBox
