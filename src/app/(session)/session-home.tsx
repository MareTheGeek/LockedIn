import '@/global.css'

import { useCallback, useRef, useState } from 'react'

import { styled } from 'nativewind'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWorkoutState } from '@/src/types/exercise'
import { SessionMuscleGroup } from '@/src/types/session'

import MainButton from '@/src/components/buttons/MainButton'
import AddWorkout from '@/src/components/modal/AddWorkout'
import BottomSheet, {
  BottomSheetRefProps,
} from '@/src/components/modal/BottomSheet'
import SmallModal from '@/src/components/modal/SmallModal'
import SessionStatusIsland from '@/src/components/session/SessionStatusIsland'
import WorkoutBuild from '@/src/components/session/WorkoutBuild'

const SafeAreaView = styled(RNSafeAreaView)

const sessionHome = () => {
  const [build, setBuild] = useState<AddWorkoutState | null>(null)
  const [buildToEdit, setBuildToEdit] = useState<SessionMuscleGroup | null>(
    null,
  )

  const { exercise_list } = useSessionStore()
  const removeBuild = useSessionStore((store) => store.removeBuild)

  const addworkoutRef = useRef<BottomSheetRefProps>(null)
  const sessionSettingsRef = useRef<BottomSheetRefProps>(null)
  const editRemoveBuildRef = useRef<Map<string, BottomSheetRefProps>>(new Map())

  const onPressAddWorkout = useCallback(() => {
    const isActive = addworkoutRef?.current?.isActive()
    isActive
      ? addworkoutRef?.current?.scrollTo(0)
      : addworkoutRef?.current?.scrollTo(addworkoutRef.current?.MAX_TRANSLATE_Y)
  }, [])

  const openSessionSettingsModal = useCallback(() => {
    const isActive = sessionSettingsRef?.current?.isActive()
    isActive
      ? sessionSettingsRef?.current?.scrollTo(0)
      : sessionSettingsRef?.current?.scrollTo(
          sessionSettingsRef.current?.MAX_TRANSLATE_Y,
        )
  }, [])

  const openEditRemoveBuildModal = useCallback((id: string) => {
    const node = editRemoveBuildRef.current.get(id)
    const isActive = node?.isActive()
    isActive ? node?.scrollTo(0) : node?.scrollTo(node.MAX_TRANSLATE_Y)
  }, [])

  const onBuildLoaded = useCallback(() => {
    setBuildToEdit(null)
  }, [])

  const handleViewWorkout = () => {
    openSessionSettingsModal()
    console.log('View Workout')
  }

  const handleEndSession = () => {
    openSessionSettingsModal()
    console.log('End Session')
  }

  return (
    <GestureHandlerRootView className='flex-1'>
      <BottomSheet ref={sessionSettingsRef}>
        <SmallModal
          modalFor='Session Settings'
          modalTitle='Current Session'
          topButtonLabel='View Workout'
          topButtonLink='/(session)/session-home'
          bottomButtonLabel='End Session'
          bottomButtonLink='/(tabs)'
          topButtonFn={handleViewWorkout}
          bottomButtonFn={handleEndSession}
          closeModal={openSessionSettingsModal}
        />
      </BottomSheet>

      <BottomSheet ref={addworkoutRef}>
        <AddWorkout
          onSubmit={setBuild}
          pressedButton={onPressAddWorkout}
          buildToEdit={buildToEdit}
          onBuildLoaded={onBuildLoaded}
        />
      </BottomSheet>

      {exercise_list &&
        exercise_list.map((builder) => (
          <BottomSheet
            key={builder.main_muscle_id}
            ref={(refid) => {
              if (refid) {
                editRemoveBuildRef.current.set(builder.main_muscle_id, refid)
              } else {
                editRemoveBuildRef.current.delete(builder.main_muscle_id)
              }
            }}
          >
            <SmallModal
              modalFor='Edit/Remove Workout Build'
              topButtonLabel={`Edit ${builder.main_muscle_group}`}
              topButtonLink='/(session)/session-home'
              topButtonFn={() => {
                setBuildToEdit(builder)
                openEditRemoveBuildModal(builder.main_muscle_id)
                console.log(`Edit ${builder.main_muscle_group}`)

                onPressAddWorkout()
              }}
              bottomButtonLabel='Remove'
              bottomButtonLink='/session-home'
              bottomButtonFn={() => {
                removeBuild(builder)
                console.log(`Removed ${builder.main_muscle_group}`)
                openEditRemoveBuildModal(builder.main_muscle_id)
              }}
              closeModal={() =>
                openEditRemoveBuildModal(builder.main_muscle_id)
              }
            />
          </BottomSheet>
        ))}

      <SafeAreaView className=' h-full p-4 -z-10 bg-primary '>
        {/* Session Island */}
        <SessionStatusIsland pressedButton={openSessionSettingsModal} />

        {/* Add Workout Button */}
        <TouchableOpacity
          className='add-workout-btn'
          onPress={onPressAddWorkout}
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
                    pressedButton={() =>
                      openEditRemoveBuildModal(builder.main_muscle_id)
                    }
                  />
                ))}
            </View>
          </ScrollView>
        </View>

        {/* Start Workout Button */}
        <View className='mt-auto'>
          <MainButton
            enabled = {exercise_list.length > 0}
            buttonFn={() => console.log('Start Workout')}
          />
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  )
}

export default sessionHome
