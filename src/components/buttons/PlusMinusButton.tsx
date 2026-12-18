import { icons } from '@/constants/icons'
import { PlusMinusProps } from '@/src/types/modal'
import { Image } from 'expo-image'
import { Text, TouchableOpacity, View } from 'react-native'

const PlusMinusButton = ({
  label,
  numberInput,
  unit,
  add,
  subtract,
}: PlusMinusProps) => {
  return (
    <View>
      <Text className='font-poppins mb-1 text-[16px] tracking-tight'>
        {label}
      </Text>
      <View className='h-14 border-1 rounded-[2px] justify-center p-2'>
        <View className=' flex-row justify-between '>
          <TouchableOpacity
            className='  bg-secondary rounded-[2px] w-10 h-10 items-center justify-center'
            onPress={subtract}
          >
            <Image
              source={icons.minus}
              contentFit='contain'
              style={{ width: 16, height: 16 }}
            />
          </TouchableOpacity>

          <View className='flex-row items-center my-2 gap-[1px]'>
            <Text className='font-poppins-medium text-4xl tracking-tight '>
              {numberInput}
            </Text>

            <Text className='font-poppins text-xl tracking-tight top-[3px]  '>
              {unit}
            </Text>
          </View>

          <TouchableOpacity
            className='  bg-secondary rounded-[2px] w-10 h-10 items-center justify-center'
            onPress={add}
          >
            <Image
              source={icons.plus}
              contentFit='contain'
              style={{ width: 16, height: 16 }}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default PlusMinusButton
