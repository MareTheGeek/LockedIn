import '@/global.css'
import { Stack } from 'expo-router'
import { styled } from 'nativewind'
import { useCallback, useRef, useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWorkoutState } from '@/src/types/exercise'
import { SessionMuscleGroup } from '@/src/types/session'

import AddWorkout from '@/src/components/modal/AddWorkout'
import BottomSheet, {
  BottomSheetRefProps,
} from '@/src/components/modal/BottomSheet'
import SmallModal from '@/src/components/modal/SmallModal'
import { SessionHomeContext } from '@/src/components/session/SessionHomeContext'
import SessionStatusIsland from '@/src/components/session/SessionStatusIsland'

const SafeAreaView = styled(RNSafeAreaView)

export default function RootLayout() {
  const [build, setBuild] = useState<AddWorkoutState | null>(null)
  const [buildToEdit, setBuildToEdit] = useState<SessionMuscleGroup | null>(
    null,
  )
  const { exercise_list } = useSessionStore()
  const removeBuild = useSessionStore((store) => store.removeBuild)

  const sessionSettingsRef = useRef<BottomSheetRefProps>(null)
  const addworkoutRef = useRef<BottomSheetRefProps>(null)
  const editRemoveBuildRef = useRef<Map<string, BottomSheetRefProps>>(new Map())

  const openSessionSettingsModal = useCallback(() => {
    const isActive = sessionSettingsRef?.current?.isActive()
    isActive
      ? sessionSettingsRef?.current?.scrollTo(0)
      : sessionSettingsRef?.current?.scrollTo(
          sessionSettingsRef.current?.MAX_TRANSLATE_Y,
        )
  }, [])

  const openAddWorkoutModal = useCallback(() => {
    const isActive = addworkoutRef?.current?.isActive()
    isActive
      ? addworkoutRef?.current?.scrollTo(0)
      : addworkoutRef?.current?.scrollTo(addworkoutRef.current?.MAX_TRANSLATE_Y)
    console.log('opened')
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
    <GestureHandlerRootView>
      <SessionHomeContext.Provider
        value={{
          openAddWorkout: openAddWorkoutModal,
          openBuildOptions: openEditRemoveBuildModal,
        }}
      >
        <SafeAreaView className='  bg-primary ' edges={['top']}>
          <SessionStatusIsland pressedButton={openSessionSettingsModal} />
        </SafeAreaView>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name='session-home' />
        </Stack>

        <BottomSheet ref={addworkoutRef}>
          <AddWorkout
            onSubmit={() => {
              setBuild
              console.log(exercise_list.flatMap((ex) => ex.exercises))
            }}
            pressedButton={openAddWorkoutModal}
            buildToEdit={buildToEdit}
            onBuildLoaded={onBuildLoaded}
          />
        </BottomSheet>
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

                  openAddWorkoutModal()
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
      </SessionHomeContext.Provider>
    </GestureHandlerRootView>
  )
}
