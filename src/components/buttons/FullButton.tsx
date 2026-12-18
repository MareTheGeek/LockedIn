import { FullButtonProps } from '@/src/types/modal'
import { Pressable, Text } from 'react-native'

const FullButton = ({ buttonText, buttonColor, onPress }: FullButtonProps) => {
  return (
    <Pressable
      className={`${buttonColor} h-14 items-center justify-center border-2 shadow-[-3px_3px_0px_rgba(0,0,0,1)] active:shadow-[0px_0px_0px_rgba(0,0,0,1)] rounded-[2px] transition-all`} onPress={onPress}
    >
      <Text className='text-4xl font-bebas-bold pt-1'>{buttonText}</Text>
    </Pressable>
  )
}

export default FullButton
