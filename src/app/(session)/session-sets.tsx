import { SegementedControl } from '@/src/components/buttons/SegementedControl'
import SetCard from '@/src/components/session/SetCard'
import { useState } from 'react'
import { ScrollView, Text, View } from 'react-native'

const options = ['Current', 'History']

const SessionSets = () => {
  const [selectedOption, setSelectedOption] = useState('Current')
  return (
    <View className='bg-primary flex-1 p-4 pt-0'>
      <View className='flex-row gap-2'>
        <View className='bg-accent-1 border-2 rounded-[2px] self-start px-2'>
          <Text className='font-bebas-bold text-2xl mt-[3px]'>Shoulders</Text>
        </View>
        <View className='bg-accent-2 border-2 rounded-[2px] self-start px-2'>
          <Text className='font-bebas-bold text-2xl mt-[3px]'>Front Delts</Text>
        </View>
      </View>
      <View className='pt-2'>
        <Text className='font-bebas-bold text-5xl'>Military Press</Text>
      </View>
      <View className='border-2 rounded-[2px] flex-1 p-2 mt-1 '>
        <View className='mb-2'>
          <SegementedControl
            options={options}
            selectedOption={selectedOption}
            onOptionPress={setSelectedOption}
          />
        </View>
        <ScrollView>
          <View className='gap-2'>
            {/* <SetCard />
            <SetCard />
            <SetCard /> */}
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

export default SessionSets
