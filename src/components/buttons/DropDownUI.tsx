import { icons } from '@/constants/icons'
import { colorRgbaCode } from '@/constants/theme'
import { Image } from 'expo-image'
import React, { useCallback, useImperativeHandle } from 'react'
import { Pressable, Text, View } from 'react-native'
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated'

type DropdownUIProps = {
  children?: React.ReactNode
  selected?: string 
  isEnabled: boolean
  headerColor: 'primary' | 'accent1' | 'accent2'
  toggleDropDown: () => void
}

export type DropdownUIRefProps = {
  isActive: () => boolean
  toggle: () => boolean
  closeDropDown: () => boolean
}

const DropDownUI = React.forwardRef<DropdownUIRefProps, DropdownUIProps>(
  ({ children, selected, isEnabled, headerColor, toggleDropDown }, ref) => {
    const active = useSharedValue(false)
    const toggle = useCallback(() => {
      return (active.value = !active.value)
    }, [])

    const closeDropDown = useCallback(() => {
      return (active.value = false)
    }, [])

    const isActive = useCallback(() => {
      return active.value
    }, [])

    useImperativeHandle(
      ref,
      () => ({
        toggle,
        closeDropDown,
        isActive,
      }),

      [toggle, closeDropDown],
    )

    const dropHeight = { before: 56, after: 340 }
    const dropdownHeight = useSharedValue(dropHeight.before)
    const buttonShadow = useSharedValue(3)

    const rDropdown = useAnimatedStyle(() => {
      if (active.value) {
        dropdownHeight.value = withSpring(dropHeight.after, {
          damping: 120,
        })
        buttonShadow.value = withTiming(0, { duration: 250 })
      } else {
        dropdownHeight.value = withSpring(dropHeight.before, { damping: 120 })
        buttonShadow.value = withTiming(3, { duration: 250 })
      }
      return {
        maxHeight: dropdownHeight.value,
        top: -buttonShadow.value,
        left: buttonShadow.value,
      }
    })

    const rotateArrow = useAnimatedStyle(() => {
      const rotate = interpolate(
        dropdownHeight.value,
        [dropHeight.before, dropHeight.after],
        [0, 180],
        Extrapolation.CLAMP,
      )
      return {
        transform: [{ rotateZ: `${rotate}deg` }],
      }
    })

    const rHeaderOpacity = useAnimatedStyle(() => {
      const alpha = interpolate(
        dropdownHeight.value,
        [dropHeight.before, dropHeight.after],
        [1, 0],
        Extrapolation.CLAMP,
      )

      const rgb = selected ? colorRgbaCode[headerColor] : colorRgbaCode.primary

      return {
        backgroundColor: `rgba(${rgb}, ${alpha})`,
      }
    })

    return isEnabled ? (
      <View className=''>
        <View className='absolute bg-secondary h-14 w-full rounded-[2px]' />
        <Animated.View
          className=' bg-primary w-full overflow-hidden border-[2px] rounded-[2px] '
          style={rDropdown}
        >
          <Pressable onPress={toggleDropDown}>
            <Animated.View style={rHeaderOpacity}>
              <View className='flex-row justify-between items-center h-14 px-4 '>
                {selected ? (
                  <Text className='font-bebas-bold text-4xl leading-0 tracking-[-0.4px]   '>
                    {selected}
                  </Text>
                ) : (
                  <Text className='font-poppins text-xl tracking-tight  mb-1 '>
                    Select Muscle Group
                  </Text>
                )}
                <Animated.View style={rotateArrow}>
                  <Image
                    source={icons.arrowDown}
                    contentFit='contain'
                    style={{ width: 18, height: 18 }}
                  />
                </Animated.View>
              </View>
            </Animated.View>
          </Pressable>

          <View className=' m-4 flex-row flex-wrap gap-2 '>{children}</View>
        </Animated.View>
      </View>
    ) : (
      <View>
        <View className='absolute bg-disabled-1 h-14 w-full rounded-[2px] ' />
        <Pressable className=' bg-primary w-full overflow-hidden border-[2px] rounded-[2px] border-disabled-1 top-[-3px] left-[3px] active:top-0 active:left-0 transition-all h-14'>
          <View>
            <Animated.View className='bg-primary'>
              <View className='flex-row justify-between items-center h-14 px-4 '>
                <Text className='font-poppins text-xl tracking-tight mb-1 text-disabled-1'>
                  Select Muscle Group
                </Text>

                <View>
                  <Image
                    source={icons.arrowDownDisabled}
                    contentFit='contain'
                    style={{ width: 18, height: 18 }}
                  />
                </View>
              </View>
            </Animated.View>
          </View>
        </Pressable>
      </View>
    )
  },
)

export default DropDownUI
