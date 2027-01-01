import { mockMuscleGroup } from '@/src/data/mockExerciseData'
import { useSessionStore } from '@/src/store/useSessionStore'
import { AddWokroutProps } from '@/src/types/exercise'
import { findExerciseById } from '@/src/utils/findExercise'
import { useCallback, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import CHeckBoxTag from '../buttons/CHeckBoxTag'
import DropDownUI, { DropdownUIRefProps } from '../buttons/DropDownUI'
import FullButton from '../buttons/FullButton'
import MuscleSubMuscle from '../buttons/MuscleSubMuscle'
import SelectedExerciseTag from '../buttons/SelectedExerciseTag'

const AddWorkout = ({
  addWorkoutState,
  addWorkoutActions,
  closeModal,
}: AddWokroutProps) => {
  const buildWorkout = useSessionStore((store) => store.buildWorkout)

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
    buildWorkout(addWorkoutState)
    closeMuscleDropdown()
    closeSubMuscleDropdown()
    closeModal()
  }

  return (
    <View className='gap-4 flex-1'>
      {/* Muscle group dropdown */}
      <View className=' gap-3'>
        <Text className='font-poppins text-[16px] tracking-tight'>
          Muscle Group
        </Text>
        <View className='w-full h-14'>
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
      <View className=' gap-1'>
        <View className='flex-row items-center h-6 gap-1 mb-1'>
          <Text className='font-poppins text-[16px] tracking-tight'>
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
          className='border-secondary border-1 justify-center p-2 rounded-[2px]'
          style={{
            minHeight: 56,
          }}
        >
          {selectedExercises.length > 0 ? (
            <View className='flex-row flex-wrap gap-2 '>
              {selectedExercises.map((exercise) => (
                <SelectedExerciseTag
                  key={exercise.id}
                  exerciseName={exercise.name}
                  checked={addWorkoutState.selectedExerciseIds.includes(
                    exercise.id,
                  )}
                  onPress={() => {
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
              <Text className='font-poppins text-xl tracking-tight text-disabled-1 rounded-[2px] ml-2'>
                Selected Exercise
              </Text>
            </Animated.View>
          )}
        </Animated.View>
      </View>

      {/* Submuscle dropdown */}
      <View className=''>
        <Text
          className={`${selectedMuscle ? 'text-secondary' : 'text-disabled-1'} font-poppins-medium mb-2 text-xl tracking-tight text-disabled-1`}
        >
          Sub Muscle
        </Text>

        <View className='w-full h-14 '>
          <View className='z-10 absolute w-full'>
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
        className={`${selectedSubMuscle ? 'border-secondary' : 'border-disabled-1'}  
      p-3 border-1 min-h-45 rounded-[2px]`}
      >
        <View className='flex-row flex-1 w-full gap-2 flex-wrap'>
          {selectedSubMuscle ? (
            selectedSubMuscle.exercises.map((exercise) => (
              <CHeckBoxTag
                key={exercise.id}
                exerciseName={exercise.name}
                checked={addWorkoutState.selectedExerciseIds.includes(
                  exercise.id,
                )}
                onPress={() => {
                  addWorkoutActions({
                    type: 'TOGGLE_EXERCISE',
                    payload: exercise.id,
                  })
                }}
              />
            ))
          ) : (
            <Text className='font-poppins text-xl tracking-tight text-disabled-1 rounded-[2px]'>
              Muscle Group Exercise List
            </Text>
          )}
        </View>
      </View>

      {/* // Reset / Enter buttons */}
      <View className='flex-row gap-4 '>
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
          buttonText='Enter'
          buttonColor='bg-accent-1'
          onPress={handleSubmitBuild}
        />
      </View>
    </View>
  )
}

export default AddWorkout
