import { icons } from '@/constants/icons'
import { mockMuscleGroup } from '@/src/data/mockExerciseData'
import {
  addWorkoutReducer,
  initialState,
} from '@/src/reducers/addWorkoutReducer'
import { useSessionStore } from '@/src/store/useSessionStore'
import { ButtonPress, Exercise, SubmitWorkoutBuild } from '@/src/types/exercise'
import { findExerciseById } from '@/src/utils/findExercise'
import { Image } from 'expo-image'
import { useEffect, useReducer, useState } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
import ExerciseListCheckBox from '../buttons/ExerciseListCheckBox'
import MuscleSubMuscle from '../buttons/MuscleSubMuscle'
import SelectedExerciseTag from '../buttons/SelectedExerciseTag'

const AddWorkout = ({
  onSubmit,
  buildToEdit,
  onBuildLoaded,
  pressedButton,
}: ButtonPress & SubmitWorkoutBuild) => {
  const [state, dispatch] = useReducer(addWorkoutReducer, initialState)
  const buildWorkout = useSessionStore((store) => store.buildWorkout)
  const exerciseList = useSessionStore((store) => store.exercise_list)

  useEffect(() => {
    if (!buildToEdit) return

    dispatch({
      type: 'LOAD_BUILD',
      payload: {
        selectedMainMuscleId: buildToEdit.main_muscle_id,
        selectedSubMuscleId: buildToEdit.exercises[0]?.sub_muscle_id ?? null,
        selectedExerciseIds: buildToEdit.exercises.map(
          (exercise) => exercise.exercise_id,
        ),
      },
    })
    onBuildLoaded()
  }, [buildToEdit, onBuildLoaded])

  const [expandedMuscleGroup, setExpandedMuscleGroup] = useState<boolean>(false)
  const [expandedSubMuscleGroup, setExpandedSubMuscleGroup] =
    useState<boolean>(false)

  const selectedMuscle = mockMuscleGroup.find(
    (muscle) => muscle.id === state.selectedMainMuscleId,
  )
  const muscleSubMuscles = selectedMuscle?.subMuscles ?? []
  const selectedSubMuscle = muscleSubMuscles.find(
    (sub) => sub.id === state.selectedSubMuscleId,
  )

  const selectedExercises = state.selectedExerciseIds.flatMap((id) => {
    const exercise = findExerciseById(id)
    return exercise ? [exercise] : []
  })

  const expandMuscle = () => {
    setExpandedMuscleGroup((prev) => !prev)
    setExpandedSubMuscleGroup(false)
  }
  const expandSubMuscle = () => {
    setExpandedSubMuscleGroup((prev) => !prev)
    setExpandedMuscleGroup(false)
  }

  const openAddWorkout = () => {
    pressedButton()
    setExpandedSubMuscleGroup(false)
    setExpandedMuscleGroup(false)
    dispatch({
      type: 'RESET',
    })
  }

  const handleSubmitBuild = () => {
    onSubmit(state)
    buildWorkout(state)
    openAddWorkout()
  }

  const checkExerciseList = (exerciseId: Exercise['id']) =>
    exerciseList.some((group) =>
      group.exercises.some((exercise) => exercise.exercise_id === exerciseId),
    )

  return (
    <View className='px-5 flex-1 bg-primary '>
      <TouchableOpacity className='mb-4 ml-auto' onPressOut={openAddWorkout}>
        <Image
          source={icons.close}
          contentFit='contain'
          style={{ width: 32, height: 32 }}
        />
      </TouchableOpacity>

      {/* Muscle group dropdown */}
      <View className='mb-4'>
        <Text className='font-poppins-medium mb-2 text-xl tracking-tight'>
          Muscle Group
        </Text>
        <View>
          <Pressable
            className={`${selectedMuscle ? 'bg-accent-1' : 'bg-primary'} p-4 border-[2px] shadow-[-3px_3px_0px_rgba(0,0,0,1)] flex-row items-center justify-between rounded-[2px] active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all h-14`}
            onPress={expandMuscle}
          >
            <Text
              className={`${selectedMuscle ? 'font-bebas-bold text-4xl leading-[0]' : 'font-poppins-medium text-xl tracking-tight'}`}
            >
              {selectedMuscle ? selectedMuscle.name : 'Select Muscle Group'}
            </Text>

            <Animated.View
              style={{
                transform: [
                  { rotateZ: expandedMuscleGroup ? '180deg' : '0deg' },
                ],
                transitionProperty: 'transform',
                transitionDuration: '300ms',
                transitionTimingFunction: 'ease-in-out',
              }}
            >
              <Image
                source={icons.arrowDown}
                contentFit='contain'
                style={{ width: 18, height: 18 }}
              />
            </Animated.View>
          </Pressable>

          {/* Expanded Muscle */}
          {/* <View
            className={`${expandedMuscleGroup ? 'h-[280px] opacity-100' : 'h-0 opacity-0'} border-[2px] border-t-0 z-20 absolute bg-primary w-full rounded-[2px] top-[54px] transition-all duration-300 ease-in-out `}
          ></View> */}
          <Animated.View
            className={`border-[2px] border-t-0 z-20 absolute bg-primary w-full rounded-[2px] top-[53px] transition-all duration-300 ease-in-out `}
            style={{
              height: expandedMuscleGroup ? 280 : 0,
              transitionProperty: 'height',
              transitionDuration: 300,
            }}
          >
            {expandedMuscleGroup && (
              <View className='flex-row flex-wrap gap-2 p-4'>
                {mockMuscleGroup.map((muscle) => (
                  <MuscleSubMuscle
                    key={muscle.id}
                    id={muscle.id}
                    name={muscle.name}
                    expanded={expandedMuscleGroup}
                    onPress={() => {
                      dispatch({
                        type: 'SELECT_MAIN_MUSCLE',
                        payload: muscle.id,
                      })
                      setExpandedMuscleGroup(false)
                      setExpandedSubMuscleGroup(false)
                    }}
                    subMuscles={muscle.subMuscles}
                  />
                ))}
              </View>
            )}
          </Animated.View>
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
          // layout={LinearTransition.duration(1000)}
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
                    state.selectedExerciseIds.includes(exercise.id) ||
                    checkExerciseList(exercise.id)
                  }
                  onChange={() => {
                    dispatch({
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
        <View className='max-h-fit'>
          {selectedMuscle ? (
            <Pressable
              className={`${selectedSubMuscle ? 'bg-accent-2' : 'bg-primary'} p-4 border-[2px] shadow-[-3px_3px_0px_rgba(0,0,0,1)] flex-row items-center justify-between rounded-[2px] active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all h-14`}
              onPress={expandSubMuscle}
            >
              <Text
                className={`${selectedSubMuscle ? 'font-bebas-bold text-4xl leading-[0]' : 'font-poppins-medium text-xl tracking-tight'}`}
              >
                {selectedSubMuscle
                  ? selectedSubMuscle.name
                  : 'Filter by Sub Muscle'}
              </Text>

              <Image
                source={icons.arrowDown}
                contentFit='contain'
                style={{ width: 18, height: 18 }}
              />
            </Pressable>
          ) : (
            <Pressable className='p-4 border-[2px] border-disabled-1 shadow-[-3px_3px_0px_rgba(128,128,128,1)] flex-row items-center justify-between rounded-[2px] active:shadow-[0px_0px_0px_rgba(128,128,128,1)] transition-all'>
              <Text className='font-poppins-medium text-xl text-disabled-1 tracking-tight'>
                Filter by Sub Muscle
              </Text>

              <Image
                source={icons.arrowDownDisabled}
                contentFit='contain'
                style={{ width: 18, height: 18 }}
              />
            </Pressable>
          )}

          {/* Expanded Sub Muscle */}
          <View
            className={`${expandedSubMuscleGroup ? 'max-h-[280px] opacity-100' : 'max-h-0 opacity-0'} border-[2px] border-t-0 z-10 absolute bg-primary w-full rounded-[2px] top-[54px] transition-all duration-300 ease-in-out `}
          >
            {expandedSubMuscleGroup && (
              <View className='flex-row flex-wrap gap-2 p-4'>
                {muscleSubMuscles.map((subMuscle) => (
                  <MuscleSubMuscle
                    key={subMuscle.id}
                    id={subMuscle.id}
                    name={subMuscle.name}
                    expanded={expandedSubMuscleGroup}
                    onPress={() => {
                      dispatch({
                        type: 'SELECT_SUB_MUSCLE',
                        payload: subMuscle.id,
                      })
                      setExpandedMuscleGroup(false)
                      setExpandedSubMuscleGroup(false)
                    }}
                    exercises={subMuscle.exercises}
                  />
                ))}
              </View>
            )}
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
                  state.selectedExerciseIds.includes(exercise.id) ||
                  checkExerciseList(exercise.id)
                }
                onChange={() => {
                  dispatch({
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
      <View className='flex-row mb-4'>
        <TouchableOpacity
          className='border-[2px] border-secondary h-14 justify-center mr-4 w-[33%]'
          onPress={() => {
            dispatch({
              type: 'RESET',
            })
            setExpandedMuscleGroup(false)
            setExpandedSubMuscleGroup(false)
          }}
        >
          <Text className='font-bebas-bold text-4xl text-center'>Reset</Text>
        </TouchableOpacity>
        {selectedExercises.length > 0 ? (
          <Pressable
            className='bg-accent-1 flex-1 h-14 border-[2px]  rounded-[2px] justify-center shadow-[-3px_3px_0px_rgba(0,0,0,1)] active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all'
            onPress={handleSubmitBuild}
          >
            <Text className='font-bebas-bold text-4xl text-center'>Enter</Text>
          </Pressable>
        ) : (
          <Pressable className='bg-primary flex-1 h-14 border-[2px] rounded-[2px] border-disabled-1 justify-center shadow-[-3px_3px_0px_rgba(128,128,128,1)] active:shadow-[0px_0px_0px_rgba(128,128,128,1)] transition-all'>
            <Text className='font-bebas-bold text-4xl text-center text-disabled-1'>
              Enter
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  )
}

export default AddWorkout
