import React from 'react'
import { Pressable, Text, useWindowDimensions, View } from 'react-native'
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated'

type SegementedControlProps = {
  options: string[]
  selectedOption: string
  onOptionPress?: (option: string) => void
}

const SegementedControl: React.FC<SegementedControlProps> = React.memo(
  ({ options, selectedOption, onOptionPress }) => {
    const { width: windowWidth } = useWindowDimensions()
    const segementedControlWidth = windowWidth / 2.5
    const itemWidth = segementedControlWidth / options.length
    const rStyle = useAnimatedStyle(() => {
      return {
        left: withTiming(itemWidth * options.indexOf(selectedOption)),
      }
    }, [selectedOption, options, itemWidth])
    return (
      <View
        className='flex-row h-9 bg-primary'
        style={{
        //   width: segementedControlWidth,
          //   paddingLeft: internalPadding / 2,
        }}
      >
        <Animated.View
          style={[
            {
              width: itemWidth,
            },
            rStyle,
          ]}
          className='absolute h-full  bg-secondary rounded-[4px] '
        />
        {options.map((option) => {
          return (
            <Pressable
              key={option}
              className='justify-center items-center'
              style={{ width: itemWidth }}
              onPress={() => {
                onOptionPress?.(option)
              }}
            >
              <Text
                className={`${selectedOption === option ? 'text-primary' : 'text-secondary'} font-poppins-medium text-[16px] tracking-tight `}
              >
                {option}
              </Text>
            </Pressable>
          )
        })}
      </View>
    )
  },
)

export { SegementedControl }
