import { icons } from '@/constants/icons'
import { useSessionActions } from '@/src/context/sessionContext'
import { WorkoutSet } from '@/src/types/session'
import { Image } from 'expo-image'
import { Text, TouchableOpacity, View } from 'react-native'

const SetCard = ({
  set_id,
  set_number,
  weight,
  reps,
  rest_time,
  tempo,
  note,

}: WorkoutSet) => {
   const { openSetCardMenu } = useSessionActions()
  return (
    <View className='bg-primary p-2 border-[1px] rounded-[2px]'>
      <View className='flex-row items-center justify-between h-8  '>
        <View className='bg-secondary items-center justify-center w-8 h-8 rounded-[2px]'>
          <Text className='text-primary font-poppins-bold text-2xl round leading-0'>
            {set_number}
          </Text>
        </View>
        <View className='flex-row flex-1 justify-center items-end h-full px-1'>
          <Text className='font-poppins-medium text-3xl tracking-tight  leading-0 '>
            {weight}
          </Text>

          <Text className='font-poppins tracking-tight text-xs h-[50%]'>
            lbs
          </Text>
        </View>
        <View className='flex-row flex-1 justify-center items-end h-full px-1 border-x-1 '>
          <Text className='font-poppins-medium text-3xl tracking-tight  leading-0'>
            {reps}
          </Text>
          <Text className='font-poppins tracking-tight text-xs h-[50%] '>
            rps
          </Text>
        </View>
        <View className='flex-row px-3 justify-center items-center  border-r-1'>
          <Text className='font-poppins-medium text-3xl tracking-tight h-full leading-0'>
            {tempo}
          </Text>
        </View>
        <View className='flex-row flex-1 justify-center items-center px-1 '>
          <Text className='font-poppins-medium text-3xl tracking-tight leading-0 '>
            {rest_time}
          </Text>
          <View className=''>
            <Text className='font-poppins tracking-tight leading-none mt-1 text-xs '>
              sec
            </Text>
            <Text className='font-poppins tracking-tight leading-none text-xs '>
              rest
            </Text>
          </View>
        </View>
        <TouchableOpacity
          className=' items-center justify-center px-1'
          onPress={() => openSetCardMenu(set_id)}
        >
          <Image
            source={icons.threedotmenu}
            contentFit='contain'
            style={{ width: 5, height: 17 }}
          />
        </TouchableOpacity>
      </View>
      {note && (
        <View className='p-2 bg-secondary/10 mt-2  rounded-[2px]'>
          <View className='flex-row'>
            <Text className='font-poppins-bold text-[16px] tracking-tight mr-1'>
              Note:
            </Text>
            <Text className='font-poppins text-[16px] tracking-tight max-w-[85%]'>
              {note}
            </Text>
          </View>
        </View>
      )}
    </View>
  )
}

export default SetCard
