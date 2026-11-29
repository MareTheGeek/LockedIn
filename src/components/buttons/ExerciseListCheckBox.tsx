import { icons } from '@/constants/icons'
import { CheckBoxProps, Exercise } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Pressable, Text, View } from 'react-native'

const ExerciseListCheckBox = ({
  id,
  name,
  checked,
  onChange,
  disabled = false,
}: Exercise & CheckBoxProps) => {
  return (
    <Pressable
      className='exercise-item'
      onPress={() => !disabled && onChange(!checked)}
      disabled={disabled}
      accessibilityRole='checkbox'
      accessibilityState={{ checked, disabled }}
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
        {name}
      </Text>
    </Pressable>
  )
}

export default ExerciseListCheckBox
