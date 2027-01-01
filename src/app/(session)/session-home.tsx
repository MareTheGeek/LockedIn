import '@/global.css'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

import { useSessionStore } from '@/src/store/useSessionStore'

import MainButton from '@/src/components/buttons/MainButton'
import WorkoutBuild from '@/src/components/session/WorkoutBuild'

import { useSessionActions } from '@/src/context/sessionContext'

import { useRouter } from 'expo-router'
import { styled } from 'nativewind'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

const SafeAreaView = styled(RNSafeAreaView)

const SessionHome = () => {
  const { status, exercise_list } = useSessionStore()
  const startWorkout = useSessionStore((store) => store.startWorkout)
  const router = useRouter()
  const { openAddWorkout, openEditRemove } = useSessionActions()

  const handleStartWorkout = () => {
    if (exercise_list.length === 0) return
    router.push({
      pathname: '/(session)/(sets)/exercises/[id]',
      params: { id: exercise_list[0].exercises[0].session_exercise_id },
    })
    startWorkout()
    console.log(status)
  }

  return (
    <GestureHandlerRootView>
      <SafeAreaView className='flex-1 bg-primary' edges={['bottom']}>
        <View className=' flex-1  p-4 pt-0'>
          {/* Add Workout Button */}
          <TouchableOpacity
            className='add-workout-btn'
            onPress={openAddWorkout}
          >
            <Text className='add-workout-btn-text'>+ADD WORKOUT</Text>
          </TouchableOpacity>

          {/* Workout build*/}
          <View className='flex-1'>
            <ScrollView>
              <View className='gap-4 '>
                {exercise_list &&
                  exercise_list.map((builder) => (
                    <WorkoutBuild
                      exercises={builder.exercises}
                      main_muscle_group={builder.main_muscle_group}
                      key={builder.main_muscle_id}
                      main_muscle_id={builder.main_muscle_id}
                      pressedButton={openEditRemove}
                    />
                  ))}
              </View>
            </ScrollView>
          </View>

          {/* Start Workout Button */}
          <View className='mt-auto pt-3'>
            <MainButton
              enabled={exercise_list.length > 0}
              onPress={handleStartWorkout}
            />
          </View>
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  )
}

export default SessionHome
