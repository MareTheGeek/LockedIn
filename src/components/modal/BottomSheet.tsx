import { icons } from '@/constants/icons'
import { colors } from '@/constants/theme'
import { Image } from 'expo-image'
import React, { useCallback, useImperativeHandle } from 'react'
import { Dimensions, Keyboard, Pressable, View } from 'react-native'
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')
 const maxTranslateY = -SCREEN_HEIGHT

type BottonSheetProps = {
  children?: React.ReactNode
}

export type BottomSheetRefProps = {
  scrollTo: (destination: number) => void
  isActive: () => boolean
  MAX_TRANSLATE_Y: number
}

// maxTranslateY is a redundant variable because, by removing height,
// you have set the bottom sheet to inherit the height of children.
// maxTransY is not the child height, its the position

const BottomSheet = React.forwardRef<BottomSheetRefProps, BottonSheetProps>(
  ({ children  }, ref) => {
    const translateY = useSharedValue(0)
    const active = useSharedValue(false)

    const isActive = useCallback(() => {
      return active.value
    }, [])

    const scrollTo = useCallback((destination: number) => {
      'worklet'
      active.value = destination !== 0
      translateY.value = withSpring(destination, { damping: 100 })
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

    const closeSheet = useCallback(() => {
      scrollTo(0)
      Keyboard.dismiss()
    }, [])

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
      }
    })

    return (
      <GestureDetector gesture={gesture}>
        {/* bottom sheet */}
        <Animated.View
          className='w-full bg-primary absolute border-2 z-10 '
          style={[
            {
              maxHeight: SCREEN_HEIGHT + 25,
              bottom: -SCREEN_HEIGHT - 25,
              borderRadius: 25,
            },

            rBottomSheetStyle,
          ]}
        >
          {/* header line */}
          <View className='bg-secondary w-20 h-1 self-center mt-5' />

          <View className='flex-1 p-5'>
            <Pressable className=' ml-auto pb-4' onPressOut={closeSheet}>
              <Image
                source={icons.close}
                contentFit='contain'
                style={{ width: 32, height: 32 }}
              />
            </Pressable>
            {children}
          </View>
          <View className=' pb-[50px]' />
        </Animated.View>

        {/* transparent background */}
        <Animated.View
          className='absolute w-full h-full '
          style={[
            { backgroundColor: colors.secondary, opacity: 0.5 },
            disableBackground,
          ]}
        >
          <Pressable
            className='w-full h-full'
            onPressOut={closeSheet}
          ></Pressable>
        </Animated.View>
      </GestureDetector>
    )
  },
)

export default BottomSheet
