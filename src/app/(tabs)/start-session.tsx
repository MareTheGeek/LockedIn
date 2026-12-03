import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWorkoutState } from '@/src/types/exercise'

import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

import MainButton from '@/src/components/buttons/MainButton'
import AddWorkout from '@/src/components/modal/AddWorkout'
import BottomSheet, {
  BottomSheetRefProps,
} from '@/src/components/modal/BottomSheet'
import SessionSettings from '@/src/components/modal/SessionSettings'
import SessionStatusIsland from '@/src/components/session/SessionStatusIsland'
import WorkoutBuild from '@/src/components/session/WorkoutBuild'
import { styled } from 'nativewind'
import { useCallback, useRef, useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

const SafeAreaView = styled(RNSafeAreaView)

const StartSession = () => {
  const [build, setBuild] = useState<AddWorkoutState | null>(null)

  const { exercise_list } = useSessionStore()
  const removeBuild = useSessionStore((store) => store.removeBuild)

  const addworkoutRef = useRef<BottomSheetRefProps>(null)
  const sessionSettingsRef = useRef<BottomSheetRefProps>(null)

  const onPressAddWorkout = useCallback(() => {
    const isActive = addworkoutRef?.current?.isActive()
    isActive
      ? addworkoutRef?.current?.scrollTo(0)
      : addworkoutRef?.current?.scrollTo(
          addworkoutRef.current?.MAX_TRANSLATE_Y / 1.25,
        )
  }, [])

  const onPressSessionSettings = useCallback(() => {
    const isActive = sessionSettingsRef?.current?.isActive()
    isActive
      ? sessionSettingsRef?.current?.scrollTo(0)
      : sessionSettingsRef?.current?.scrollTo(
          sessionSettingsRef.current?.MAX_TRANSLATE_Y / 3,
        )
  }, [])

  return (
    <GestureHandlerRootView className='flex-1 bg-primary '>
      <BottomSheet ref={sessionSettingsRef}>
        <SessionSettings pressedButton={onPressSessionSettings} />
      </BottomSheet>

      <BottomSheet ref={addworkoutRef}>
        <AddWorkout onSubmit={setBuild} pressedButton={onPressAddWorkout} />
      </BottomSheet>
      <SafeAreaView className=' h-full p-4'>
        {/* disabled background */}
        {/* <Pressable
        className={`opacity-50 
          screen-disabled`}
        onPress={() => setModalOpen(false)}
      ></Pressable> */}

        {/* Session Settings Modal */}
        {/* <View
        className={`${modalOpen ? 'translate-y-0' : 'translate-y-90'} z-20 absolute right-0 bottom-0 left-0  transition-transform duration-300 ease-in-out`}
      >
      </View> */}
        {/* Session Island */}
        <SessionStatusIsland pressedButton={onPressSessionSettings} />

        {/* Add Workout Button */}
        <TouchableOpacity
          className='add-workout-btn'
          onPress={onPressAddWorkout}
        >
          <Text className='add-workout-btn-text'>+ADD WORKOUT</Text>
        </TouchableOpacity>

        {/* Add Workout Modal */}
        {/* <View
        className={`${addWorkoutOpen ? 'translate-y-0' : 'translate-y-200'} transition-transform duration-300 ease-in-out z-30 absolute right-0 bottom-0 left-0 `}
      ></View> */}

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
                    pressedButton={() => removeBuild(builder)}
                  />
                ))}
            </View>
          </ScrollView>
        </View>

        {/* Start Workout Button */}
        <View className='mt-auto'>
          <MainButton />
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  )
}

export default StartSession
