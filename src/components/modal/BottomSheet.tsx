import { colors } from '@/constants/theme'
import React, { useCallback, useImperativeHandle } from 'react'
import { Dimensions, Pressable, View } from 'react-native'
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler'
import Animated, {
  Extrapolation,
  interpolate,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')
export const DEFAULT_MAX_TRANSLATE_Y = -SCREEN_HEIGHT

type BottonSheetProps = {
  children?: React.ReactNode
  maxTranslateY?: number
}

export type BottomSheetRefProps = {
  scrollTo: (destination: number) => void
  isActive: () => boolean
  MAX_TRANSLATE_Y: number
}


// maxTranslateY is a redundant variable because you set the bottom sheet to inherit the height of children.
// its not the child height, its the position

const BottomSheet = React.forwardRef<BottomSheetRefProps, BottonSheetProps>(
  ({ children, maxTranslateY = DEFAULT_MAX_TRANSLATE_Y }, ref) => {
    const translateY = useSharedValue(0)
    const active = useSharedValue(false)
    const scrollTo = useCallback((destination: number) => {
      'worklet'
      active.value = destination !== 0
      translateY.value = withSpring(destination, { damping: 100 })
    }, [])
    const isActive = useCallback(() => {
      return active.value
    }, [])
    useImperativeHandle(
      ref,
      () => ({
        scrollTo,
        isActive,
        MAX_TRANSLATE_Y: maxTranslateY,
      }),
      [scrollTo, isActive, maxTranslateY],
    )
    const context = useSharedValue({ y: 0 })
    const gesture = usePanGesture({
      onBegin: () => {
        context.value = { y: translateY.value }
      },
      onUpdate: (e) => {
        translateY.value = e.translationY + context.value.y
        translateY.value = Math.max(translateY.value, maxTranslateY - 25)
      },
      onFinalize: () => {
        if (translateY.value > maxTranslateY + 100) {
          scrollTo(0)
          // if the sheet is dragged down to maxY + 100, close
        } else if (translateY.value < maxTranslateY + 100) {
          scrollTo(maxTranslateY)
          // if sheet is dragged down but has not yet reached close point,
          // scroll back up to default
        } else if (translateY.value === maxTranslateY - 25) {
          scrollTo(maxTranslateY)
          // if the sheet is dragged up a little more than the default,
          // scroll back to default
        }
      },
    })

    const rBottomSheetStyle = useAnimatedStyle(() => {
      const borderRadius = interpolate(
        translateY.value,
        [maxTranslateY / 1.5, maxTranslateY],
        [25, 2],
        Extrapolation.CLAMP,
      )
      return {
        borderRadius,
        transform: [{ translateY: translateY.value }],
      }
    })

    const disableBackground = useAnimatedStyle(() => {
      const opacity = interpolate(
        translateY.value,
        [0, maxTranslateY],
        [0, 0.5],
        Extrapolation.CLAMP,
      )
      return {
        opacity,
        // transform: [{ translateY: translateY.value }],
      }
    })

    return (
      <GestureDetector gesture={gesture}>
        {/* disabled background */}
        <Animated.View
          className='absolute w-full h-full z-10'
          style={[
            { backgroundColor: colors.secondary, opacity: 0.5 },
            disableBackground,
          ]}
        >
          <Pressable
            className='w-full h-full'
            onPressOut={() => scrollTo(0)}
          ></Pressable>
        </Animated.View>

        {/* bottom sheet */}
        <Animated.View
          className='w-full bg-primary absolute border-2 z-20'
          style={[
            {
              // height: SCREEN_HEIGHT,
              bottom: -SCREEN_HEIGHT - 50,
              borderRadius: 25,
            },
            rBottomSheetStyle,
          ]}
          // layout={LinearTransition.duration(1000)}
        >
          {/* header line */}
          <View className='bg-secondary w-20 h-1 self-center my-4' />
          {children}
          <View className='my-10'/>
        </Animated.View>
      </GestureDetector>
    )
  },
)

export default BottomSheet
