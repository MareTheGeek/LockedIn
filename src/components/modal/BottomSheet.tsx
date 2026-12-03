import React, { useCallback, useImperativeHandle } from 'react'
import { Dimensions, View } from 'react-native'
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')
const MAX_TRANSLATE_Y = -SCREEN_HEIGHT 

type BottonSheetProps = {
  children?: React.ReactNode
}

export type BottomSheetRefProps = {
  scrollTo: (destination: number) => void
  isActive: () => boolean
  MAX_TRANSLATE_Y: number
}

const ransYPercent = (percent:number) => {
  const transY = (percent / 100) * MAX_TRANSLATE_Y
  return transY
}

const BottomSheet = React.forwardRef<BottomSheetRefProps, BottonSheetProps>(
  ({ children }, ref) => {
    const translateY = useSharedValue(0)
    const active = useSharedValue(false)
    const scrollTo = useCallback((destination: number) => {
      'worklet'
      active.value = destination !== 0
      translateY.value = withSpring(destination, { damping: 80 })
    }, [])
    const isActive = useCallback(() => {
      return active.value
    }, [])
    useImperativeHandle(ref, () => ({ scrollTo, isActive, MAX_TRANSLATE_Y }), [
      scrollTo,
      isActive,
      MAX_TRANSLATE_Y
    ])
    const context = useSharedValue({ y: 0 })
    const gesture = usePanGesture({
      onBegin: () => {
        context.value = { y: translateY.value }
      },
      onUpdate: (e) => {
        translateY.value = e.translationY + context.value.y
        translateY.value = Math.max(translateY.value, MAX_TRANSLATE_Y /1.2)
      },
      onFinalize: () => {
        if (translateY.value > MAX_TRANSLATE_Y / 1.5) {
          scrollTo(0)
        } else if (translateY.value < MAX_TRANSLATE_Y / 1.5) {
          scrollTo(MAX_TRANSLATE_Y / 1.25)
        } else if (translateY.value === MAX_TRANSLATE_Y / 1.2) {
          scrollTo(MAX_TRANSLATE_Y / 1.25)
        }
      },
    })

    const rBottomSheetStyle = useAnimatedStyle(() => {
      const borderRadius = interpolate(
        translateY.value,
        [MAX_TRANSLATE_Y / 2, MAX_TRANSLATE_Y / 1.3],
        [25, 2],
        Extrapolation.CLAMP,
      )
      return {
        borderRadius,
        transform: [{ translateY: translateY.value }],
      }
    })

    return (
      <GestureDetector gesture={gesture}>

        <Animated.View
          className='w-full bg-primary absolute border-2 z-10 '
          style={[
            {
              height: SCREEN_HEIGHT,
              top: SCREEN_HEIGHT,
              borderRadius: 25,
            },
            rBottomSheetStyle,
          ]}
        >
          <View className='bg-secondary w-20 h-1 self-center my-4 rounded-full ' />
          {children}
        </Animated.View>
      </GestureDetector>
    )
  },
)

export default BottomSheet
