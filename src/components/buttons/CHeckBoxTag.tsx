import { icons } from '@/constants/icons'
import { colors } from '@/constants/theme'
import { CheckBoxProps } from '@/src/types/exercise'
import { Image } from 'expo-image'
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated'

const Timing = { duration: 300 }

const CHeckBoxTag = ({ checked, onPress, exerciseName }: CheckBoxProps) => {
  const rContainerStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(checked ? '#000' : 'transparent', Timing),
    }
  })

  const rTextStyle = useAnimatedStyle(() => {
    return {
      color: withTiming(checked ? colors.primary : colors.secondary, Timing),
    }
  })

  const rChecked = useAnimatedStyle(() => {
    return {
      height: withTiming(checked ? 16 : 0, Timing),
      width: withTiming(checked ? 16 : 0, Timing),
      opacity: withTiming(checked ? 1 : 0, Timing),
      marginRight: withTiming(checked ? 8 : 0, Timing),
    }
  })

  return (
    <Animated.View
      className='self-start border-2 px-2 py-[5px] rounded-[3px] flex-row items-center'
      style={rContainerStyle}
      onTouchEnd={onPress}
    >
      <Animated.View
        className='h-4 w-4 items-center justify-center rounded-[2px] bg-accent-1'
        style={rChecked}
      >
        {checked && (
          <Image
            source={icons.checkbox}
            contentFit='contain'
            style={{ width: 8, height: 8 }}
          />
        )}
      </Animated.View>

      <Animated.Text className='font-bebas text-2xl h-5' style={rTextStyle}>
        {exerciseName}
      </Animated.Text>
    </Animated.View>
  )
}

export default CHeckBoxTag
