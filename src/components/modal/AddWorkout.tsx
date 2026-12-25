import { mockMuscleGroup } from '@/src/data/mockExerciseData'
import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWokroutProps, Exercise } from '@/src/types/exercise'
import { findExerciseById } from '@/src/utils/findExercise'
import { useCallback, useEffect, useRef } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import DropDownUI, { DropdownUIRefProps } from '../buttons/DropDownUI'
import ExerciseListCheckBox from '../buttons/ExerciseListCheckBox'
import MuscleSubMuscle from '../buttons/MuscleSubMuscle'
import SelectedExerciseTag from '../buttons/SelectedExerciseTag'
import FullButton from '../buttons/FullButton'

const AddWorkout = ({
  addWorkoutState,
  addWorkoutActions,
  // onSubmitBuild,
  // buildToEdit,
  // onBuildLoaded,
  closeModal
}: AddWokroutProps) => {
  // const [state, dispatch] = useReducer(addWorkoutReducer, initialWorkoutState)
  const buildWorkout = useSessionStore((store) => store.buildWorkout)
  const exerciseList = useSessionStore((store) => store.exercise_list)

  const muscleDropdownRef = useRef<DropdownUIRefProps>(null)
  const subMuscleDropdownRef = useRef<DropdownUIRefProps>(null)

  const toggleMuscleDropdown = useCallback(() => {
    return muscleDropdownRef.current?.toggle()
  }, [])

  const toggleSubMuscleDropdown = useCallback(() => {
    return subMuscleDropdownRef.current?.toggle()
  }, [])

  const closeMuscleDropdown = useCallback(() => {
    return muscleDropdownRef.current?.closeDropDown()
  }, [])

  const closeSubMuscleDropdown = useCallback(() => {
    return subMuscleDropdownRef.current?.closeDropDown()
  }, [])

  const closeOtherDropdown = useCallback(
    (opening: 'muscle' | 'subMuscle') => {
      if (opening === 'muscle') {
        closeSubMuscleDropdown()
      } else {
        closeMuscleDropdown()
      }
    },
    [closeMuscleDropdown, closeSubMuscleDropdown],
  )

  // useEffect(() => {
  //   if (!buildToEdit) return

  //   addWorkoutActions({
  //     type: 'LOAD_BUILD',
  //     payload: {
  //       selectedMainMuscleId: buildToEdit.main_muscle_id,
  //       selectedSubMuscleId: buildToEdit.exercises[0]?.sub_muscle_id ?? null,
  //       selectedExerciseIds: buildToEdit.exercises.map(
  //         (exercise) => exercise.exercise_id,
  //       ),
  //     },
  //   })
  //   onBuildLoaded()
  // }, [buildToEdit, onBuildLoaded])

  const selectedMuscle = mockMuscleGroup.find(
    (muscle) => muscle.id === addWorkoutState.selectedMainMuscleId,
  )

  const muscleSubMuscles = selectedMuscle?.subMuscles ?? []
  const selectedSubMuscle = muscleSubMuscles.find(
    (sub) => sub.id === addWorkoutState.selectedSubMuscleId,
  )

  const selectedExercises = addWorkoutState.selectedExerciseIds.flatMap(
    (id) => {
      const exercise = findExerciseById(id)
      return exercise ? [exercise] : []
    },
  )

  const handleSubmitBuild = () => {
    // onSubmitBuild(addWorkoutState)
    buildWorkout(addWorkoutState)
    closeMuscleDropdown()
    closeSubMuscleDropdown()
    addWorkoutActions({
      type: 'RESET',
    })
    closeModal()
    console.log('onSubmitSets')
  }

  const checkExerciseList = (exerciseId: Exercise['id']) =>
    exerciseList.some((group) =>
      group.exercises.some((exercise) => exercise.exercise_id === exerciseId),
    )

  return (
    <View className=' flex-1'>
      {/* Muscle group dropdown */}
      <View className='mb-4'>
        <Text className='font-poppins-medium mb-2 text-xl tracking-tight'>
          Muscle Group
        </Text>
        <View className='w-full h-14 flex-1'>
          <View className='z-20  absolute w-full'>
            <DropDownUI
              toggleDropDown={() => {
                toggleMuscleDropdown()
                closeOtherDropdown('muscle')
              }}
              isEnabled
              selected={selectedMuscle?.name}
              headerColor={'accent1'}
              ref={muscleDropdownRef}
            >
              {mockMuscleGroup.map((muscle) => (
                <MuscleSubMuscle
                  key={muscle.id}
                  id={muscle.id}
                  name={muscle.name}
                  onSelectMuscle={() => {
                    addWorkoutActions({
                      type: 'SELECT_MAIN_MUSCLE',
                      payload: muscle.id,
                    })
                    closeMuscleDropdown()
                  }}
                  subMuscles={muscle.subMuscles}
                />
              ))}
            </DropDownUI>
          </View>
        </View>
      </View>

      {/* Selected Exercise tags */}
      <View className='mb-4 '>
        <View className='flex-row mb-2 items-center h-6'>
          <Text className='font-poppins-medium text-xl tracking-tight mr-2'>
            Exercises
          </Text>
          {selectedExercises.length > 0 && (
            <View className='w-6 h-6 items-center justify-center bg-secondary rounded-[2px] '>
              <Text className='font-poppins-medium text-xl tracking-tight text-primary '>
                {selectedExercises.length}
              </Text>
            </View>
          )}
        </View>
        <Animated.View
          className={`${selectedExercises.length > 0 ? 'border-secondary' : 'border-disabled-1'} border-2 justify-center p-2 rounded-[2px]`}
          style={{
            minHeight: 56,
          }}
        >
          {selectedExercises.length > 0 ? (
            <View className='flex-row flex-wrap gap-2 '>
              {selectedExercises.map((exercise) => (
                <SelectedExerciseTag
                  key={exercise.id}
                  id={exercise.id}
                  name={exercise.name}
                  checked={
                    addWorkoutState.selectedExerciseIds.includes(exercise.id) ||
                    checkExerciseList(exercise.id)
                  }
                  onChange={() => {
                    addWorkoutActions({
                      type: 'TOGGLE_EXERCISE',
                      payload: exercise.id,
                    })
                  }}
                />
              ))}
            </View>
          ) : (
            <Animated.View entering={FadeIn} exiting={FadeOut}>
              <Text className='font-poppins-medium text-xl tracking-tight text-disabled-1 rounded-[2px] ml-2'>
                Selected Exercise
              </Text>
            </Animated.View>
          )}
        </Animated.View>
      </View>

      {/* Submuscle dropdown */}
      <View className='mb-4'>
        <Text
          className={`${selectedMuscle ? 'text-secondary' : 'text-disabled-1'} font-poppins-medium mb-2 text-xl tracking-tight text-disabled-1`}
        >
          Sub Muscle
        </Text>

        <View className='w-full h-14 flex-1'>
          <View className='z-10  absolute w-full'>
            <DropDownUI
              toggleDropDown={() => {
                toggleSubMuscleDropdown()
                closeOtherDropdown('subMuscle')
              }}
              isEnabled={selectedMuscle ? true : false}
              selected={selectedSubMuscle?.name}
              headerColor={'accent2'}
              ref={subMuscleDropdownRef}
            >
              {muscleSubMuscles.map((subMuscle) => (
                <MuscleSubMuscle
                  key={subMuscle.id}
                  id={subMuscle.id}
                  name={subMuscle.name}
                  onSelectMuscle={() => {
                    addWorkoutActions({
                      type: 'SELECT_SUB_MUSCLE',
                      payload: subMuscle.id,
                    })
                    closeSubMuscleDropdown()
                  }}
                  exercises={subMuscle.exercises}
                />
              ))}
            </DropDownUI>
          </View>
        </View>
      </View>

      {/* Exercise List */}
      <View
        className={`${selectedSubMuscle ? 'border-secondary' : 'border-disabled-1'} mb-4 p-4 border-2 border-disabled-1 h-[178px] rounded-[2px]`}
      >
        {selectedSubMuscle ? (
          <View className='flex-row flex-wrap gap-2 '>
            {selectedSubMuscle?.exercises.map((exercise) => (
              <ExerciseListCheckBox
                key={exercise.id}
                id={exercise.id}
                name={exercise.name}
                checked={
                  addWorkoutState.selectedExerciseIds.includes(exercise.id) ||
                  checkExerciseList(exercise.id)
                }
                onChange={() => {
                  addWorkoutActions({
                    type: 'TOGGLE_EXERCISE',
                    payload: exercise.id,
                  })
                }}
              />
            ))}
          </View>
        ) : (
          <Text className=' font-poppins-medium text-xl tracking-tight text-disabled-1 rounded-[2px]'>
            Muscle Group Exercise List
          </Text>
        )}
      </View>

      {/* // Reset / Enter buttons */}
      <View className='flex-row  gap-4 '>
        <TouchableOpacity
          className='border-[2px] border-secondary h-14 justify-center w-[33%]'
          onPress={() => {
            addWorkoutActions({
              type: 'RESET',
            })
            closeMuscleDropdown()
            closeSubMuscleDropdown()
          }}
        >
          <Text className='font-bebas-bold text-4xl text-center'>Reset</Text>
        </TouchableOpacity>
        <FullButton
          isEnabled={selectedExercises.length > 0}
          buttonText='Save Set'
          buttonColor='bg-accent-1'
          onPress={handleSubmitBuild}
        />
      </View>
    </View>
  )
}

export default AddWorkout
