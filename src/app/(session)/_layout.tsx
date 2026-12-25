import '@/global.css'
import { Stack, useGlobalSearchParams } from 'expo-router'
import { styled } from 'nativewind'
import { useCallback, useReducer, useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

import { SessionContext } from '@/src/context/sessionContext'
import { useBottomSheetControls } from '@/src/hooks/bottomSheetHook'
import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWorkoutState } from '@/src/types/exercise'
import { SessionMuscleGroup } from '@/src/types/session'

import AddSets from '@/src/components/modal/AddSets'
import AddWorkout from '@/src/components/modal/AddWorkout'
import BottomSheet from '@/src/components/modal/BottomSheet'
import SmallModal from '@/src/components/modal/SmallModal'
import SessionStatusIsland from '@/src/components/session/SessionStatusIsland'
import {
  addSetReducer,
  addWorkoutReducer,
  initialSetState,
  initialWorkoutState,
} from '@/src/reducers/addWorkoutReducer'
import { Keyboard } from 'react-native'

const SafeAreaView = styled(RNSafeAreaView)

export default function RootLayout() {
  const bottomSheet = useBottomSheetControls()
  const [build, setBuild] = useState<AddWorkoutState | null>(null)
  const [buildToEdit, setBuildToEdit] = useState<SessionMuscleGroup | null>(
    null,
  )
  const { exercise_list } = useSessionStore()
  const removeBuild = useSessionStore((store) => store.removeBuild)
  const addSet = useSessionStore((store) => store.addSet)

  const onBuildLoaded = useCallback(() => {
    setBuildToEdit(null)
  }, [])

  const [setState, setAction] = useReducer(addSetReducer, initialSetState)
  const [workoutState, workoutAction] = useReducer(
    addWorkoutReducer,
    initialWorkoutState,
  )

  const { id: currentSessionExerciseScreen } = useGlobalSearchParams<{
    id: string
  }>()

  const exercise = exercise_list
    .flatMap((group) => group.exercises)
    .find((item) => item.session_exercise_id === currentSessionExerciseScreen)

  const handleViewWorkout = () => {
    bottomSheet.openSessionSettings()
    console.log('View Workout')
  }

  const handleEndSession = () => {
    bottomSheet.openSessionSettings()
    console.log('End Session')
  }

  const handleOpenAddSets = () => {
    setAction({
      type: 'INCREMENT_SET_NUM',
      payload: exercise ? exercise.sets.length : 0,
    })
    bottomSheet.openAddSets()
  }

  const handleEditBuild = (builder: SessionMuscleGroup) => {
    bottomSheet.openEditRemove(builder.main_muscle_id)
    workoutAction({ type: 'RESET' })
    workoutAction({
      type: 'LOAD_BUILD',
      payload: {
        selectedMainMuscleId: builder.main_muscle_id,
        selectedSubMuscleId: builder.exercises[0]?.sub_muscle_id ?? null,
        selectedExerciseIds: builder.exercises.map(
          (exercise) => exercise.exercise_id,
        ),
      },
    })
    bottomSheet.openAddWorkout()
    console.log(`Edit ${builder.main_muscle_group}`)
  }

  return (
    <GestureHandlerRootView>
      <SessionContext.Provider
        value={{
          openAddWorkout: () => {
            workoutAction({ type: 'RESET' })
            bottomSheet.openAddWorkout()
          }, // from session-home
          openEditRemove: bottomSheet.openEditRemove, // from session-home
          openAddSets: handleOpenAddSets, // from (sets)/_layout
        }}
      >
        <SafeAreaView className='bg-primary ' edges={['top']}>
          <SessionStatusIsland
            pressedButton={bottomSheet.openSessionSettings}
          />
        </SafeAreaView>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name='session-home' />
        </Stack>

        <BottomSheet ref={bottomSheet.addWorkoutRef}>
          <AddWorkout
            addWorkoutState={workoutState}
            addWorkoutActions={workoutAction}
            // onSubmitBuild={() => {
            //   setBuild
            // }}
            // buildToEdit={buildToEdit}
            // onBuildLoaded={onBuildLoaded}
            closeModal={bottomSheet.openAddWorkout}
          />
        </BottomSheet>

        <BottomSheet ref={bottomSheet.sessionSettingsRef}>
          <SmallModal
            modalFor='Session Settings'
            modalTitle='Current Session'
            topButtonLabel='View Workout'
            topButtonLink='/(session)/session-home'
            bottomButtonLabel='End Session'
            bottomButtonLink='/(tabs)'
            topButtonFn={handleViewWorkout}
            bottomButtonFn={handleEndSession}
          />
        </BottomSheet>

        {exercise_list &&
          exercise_list.map((builder) => (
            <BottomSheet
              key={builder.main_muscle_id}
              ref={(refid) => {
                if (refid) {
                  bottomSheet.editRemoveBuildRefs.current.set(
                    builder.main_muscle_id,
                    refid,
                  )
                } else {
                  bottomSheet.editRemoveBuildRefs.current.delete(
                    builder.main_muscle_id,
                  )
                }
              }}
            >
              <SmallModal
                modalFor='Edit/Remove Workout Build'
                topButtonLabel={`Edit ${builder.main_muscle_group}`}
                topButtonLink='/(session)/session-home'
                topButtonFn={
                  () => handleEditBuild(builder)
                  //   setBuildToEdit(builder)
                  //   bottomSheet.openEditRemove(builder.main_muscle_id)
                  //   bottomSheet.openAddWorkout()
                }
                bottomButtonLabel='Remove'
                bottomButtonLink='/session-home'
                bottomButtonFn={() => {
                  removeBuild(builder)
                  console.log(`Removed ${builder.main_muscle_group}`)
                  bottomSheet.openEditRemove(builder.main_muscle_id)
                }}
              />
            </BottomSheet>
          ))}

        <BottomSheet ref={bottomSheet.addSetsRef}>
          <AddSets
            exercise={exercise?.exercise_name}
            addSetState={setState}
            addSetActions={setAction}
            onSubmitSets={() => {
              Keyboard.dismiss()
              addSet(setState, currentSessionExerciseScreen)
              console.log(setState)
              bottomSheet.openAddSets()
            }}
          />
        </BottomSheet>
      </SessionContext.Provider>
    </GestureHandlerRootView>
  )
}
