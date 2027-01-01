import { FullButtonProps } from '@/src/types/modal'
import { Pressable, Text, View } from 'react-native'

const FullButton = ({
  isEnabled,
  buttonText,
  buttonColor,
  onPress,
}: FullButtonProps) => {
  return isEnabled ? (
    <View className='bg-secondary rounded-[2px] h-14 flex-1'>
      <Pressable
        className={`${buttonColor} h-14 items-center justify-center border-2 border-secondary  rounded-[2px] transition-all top-[-3px] left-[3px] active:top-0 active:left-0 `}
        onTouchEnd={onPress}
      >
        <Text className='text-4xl text-secondary font-bebas-bold pt-1'>
          {buttonText}
        </Text>
      </Pressable>
    </View>
  ) : (
    <View className='bg-disabled-1 rounded-[2px] h-14 flex-1'>
      <Pressable
        className='bg-primary h-14 items-center justify-center border-2 
      border-disabled-1 rounded-[2px] transition-all top-[-3px] left-[3px]
      active:top-0 active:left-0'
      >
        <Text className='text-4xl text-disabled-1 font-bebas-bold pt-1'>
          {buttonText}
        </Text>
      </Pressable>
    </View>
  )
}

export default FullButton
