import MainButton from '@/src/components/buttons/MainButton'
import SessionSettings from '@/src/components/modal/SessionSettings'
import SessionStatusIsland from '@/src/components/session/SessionStatusIsland'
import WorkoutBuild from '@/src/components/session/WorkoutBuild'
import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWorkoutState } from '@/src/types/exercise'


import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

import { styled } from 'nativewind'
import { useState } from 'react'
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import AddWorkout from '@/src/components/modal/AddWorkout'

const SafeAreaView = styled(RNSafeAreaView)

const StartSession = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const openModal = () => setModalOpen((prev) => !prev)

  const [addWorkoutOpen, setAddWorkoutOpen] = useState<boolean>(false)
  const openAddWorkout = () => setAddWorkoutOpen((prev) => !prev)

  const [build, setBuild] = useState<AddWorkoutState | null>(null)
  const { exercise_list } = useSessionStore()



  return (
    <SafeAreaView className='flex-1 bg-primary p-4'>
      {/* disabled background */}
      <Pressable
        className={`${modalOpen || addWorkoutOpen ? 'opacity-50' : 'opacity-0'} screen-disabled`}
        onPress={() => setModalOpen(false)}
      ></Pressable>

      {/* Session Settings Modal */}
      <View
        className={`${modalOpen ? 'translate-y-0' : 'translate-y-90'} z-20 absolute right-0 bottom-0 left-0  transition-transform duration-300 ease-in-out`}
      >
        <SessionSettings modalOpen={modalOpen} setModalOpen={openModal} />
      </View>

      {/* Add Workout Modal */}
      <View
        className={`${addWorkoutOpen ? 'translate-y-0' : 'translate-y-200'} transition-transform duration-300 ease-in-out z-30 absolute right-0 bottom-0 left-0 `}
      >
        <View className='bg-secondary w-20 h-1 self-center my-4 rounded-full' />
        <AddWorkout
          modalOpen={addWorkoutOpen}
          setModalOpen={openAddWorkout}
          onSubmit={setBuild}
        />
      </View>

      {/* Session Island */}
      <SessionStatusIsland modalOpen={modalOpen} setModalOpen={openModal} />

      {/* Add Workout Button */}
      <TouchableOpacity className='add-workout-btn' onPress={openAddWorkout}>
        <Text className='add-workout-btn-text'>+ADD WORKOUT</Text>
      </TouchableOpacity>

      {/* Workout build*/}
      <ScrollView>
        <View className='gap-4'>
          {exercise_list &&
            exercise_list.map((builder) => (
              <WorkoutBuild
                exercises={builder.exercises}
                main_muscle_group={builder.main_muscle_group}
                key={builder.main_muscle_id}
                main_muscle_id={builder.main_muscle_id}
              />
            ))}
        </View>
      </ScrollView>

      {/* Start Workout Button */}
      <View className='mt-auto'>
        <MainButton />
      </View>
    </SafeAreaView>
  )
}

export default StartSession
