import { SegementedControl } from '@/src/components/buttons/SegementedControl'
import SetCard from '@/src/components/session/SetCard'
import { useSessionStore } from '@/src/store/useSessionStore'
import { Link, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { ScrollView, Text, View } from 'react-native'

const options = ['Current', 'History']

const ExerciseDetails = () => {
  const [selectedOption, setSelectedOption] = useState('Current')
  const { id } = useLocalSearchParams<{ id: string }>()
  const { exercise_list } = useSessionStore()

  const exercise = exercise_list
    .flatMap((group) => group.exercises)
    .find((item) => item.session_exercise_id === id)

  if (!exercise) return <Text>Exercise not found</Text>
  const muscle = exercise_list.find((item) =>
    item.exercises.find((item) => item.session_exercise_id === id),
  )

  if (!muscle) return <Text>Exercise not found</Text>

  return (
    <View className='bg-primary flex-1 p-4 pt-0'>
      <View className='flex-row gap-2'>
        <View className='bg-accent-1 border-2 rounded-[2px] self-start px-2'>
          <Text className='font-bebas-bold text-2xl mt-[3px]'>{muscle.main_muscle_group}</Text>
        </View>
        <View className='bg-accent-2 border-2 rounded-[2px] self-start px-2'>
          <Text className='font-bebas-bold text-2xl mt-[3px]'>{exercise.sub_muscle_name}</Text>
        </View>
      </View>
      <View className='pt-2'>
        <Text className='font-bebas-bold text-5xl'>{exercise.exercise_name}</Text>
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
            <SetCard />
            <SetCard />
            <SetCard />
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

export default ExerciseDetails
