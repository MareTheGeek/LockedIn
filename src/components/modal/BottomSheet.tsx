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
const MAX_TRANSLATE_Y = -SCREEN_HEIGHT + 180

type BottonSheetProps = {
  children?: React.ReactNode
}

export type BottomSheetRefProps = {
  scrollTo: (destination: number) => void
  isActive: () => boolean
  MAX_TRANSLATE_Y: number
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
        translateY.value = Math.max(translateY.value, MAX_TRANSLATE_Y)
      },
      onFinalize: () => {
        if (translateY.value > -SCREEN_HEIGHT / 1.2) {
          scrollTo(0)
        }
      },
    })

    const rBottomSheetStyle = useAnimatedStyle(() => {
      const borderRadius = interpolate(
        translateY.value,
        [MAX_TRANSLATE_Y + 50, MAX_TRANSLATE_Y],
        [25, 5],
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
          className='w-full bg-accent-1 absolute border-2'
          style={[
            {
              height: SCREEN_HEIGHT,
              top: SCREEN_HEIGHT,
              borderRadius: 25,
            },
            rBottomSheetStyle,
          ]}
        >
          <View className='bg-secondary w-20 h-1 self-center my-4 rounded-full' />
          {children}
        </Animated.View>
      </GestureDetector>
    )
  },
)

export default BottomSheet
