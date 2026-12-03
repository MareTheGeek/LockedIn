import { icons } from '@/constants/icons'
import { SessionMuscleGroup } from '@/src/types/session'
import { Image } from 'expo-image'
import { useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated'
import WorkoutBuildExercise from '../buttons/WorkoutBuildExercise'
import EditRemove from '../modal/EditRemove'
import { ButtonPress } from '@/src/types/exercise'

const WorkoutBuild = ({
  main_muscle_group,
  main_muscle_id,
  exercises,
  pressedButton,
}: SessionMuscleGroup & ButtonPress) => {
  const [buildOptionOpen, setBuildOptionOpen] = useState<boolean>(false)
  const openBuildOptions = () => {
    setBuildOptionOpen((prev) => !prev)
  }
  return (
    <View className='border-2 rounded-[2px] p-4 bg-accent-1'>
      {buildOptionOpen && (
        <Animated.View
          entering={FadeInUp}
          exiting={FadeOutUp}
          className='absolute w-[66%] m-4 right-0 top-11 z-10 flex-1'
        >
          <EditRemove
            main_muscle_group={main_muscle_group}
            main_muscle_id={main_muscle_id}
            exercises={exercises}
            pressedButton={pressedButton}
          />
        </Animated.View>
      )}
      <View className='flex-row justify-between items-center'>
        <View className=''>
          <Text className='text-4xl font-bebas-bold leading-8'>
            {main_muscle_group}
          </Text>
          <Text className='font-poppins text-xl tracking-tight leading-5'>
            {exercises.length} Exercise
          </Text>
        </View>
        <View className='flex-row gap-2'>
          <Pressable className='workout-builder-option-btn bg-primary'>
            <Image
              source={icons.expand}
              contentFit='contain'
              style={{ width: 14, height: 14 }}
            />
          </Pressable>
          <Pressable
            className='workout-builder-option-btn bg-accent-1 '
            onPress={openBuildOptions}
          >
            <Image
              source={icons.menu}
              contentFit='contain'
              style={{ width: 14, height: 14 }}
            />
          </Pressable>
        </View>
      </View>
      <View className='gap-3 mt-4'>
        {exercises.map((btn) => (
          <WorkoutBuildExercise
            key={btn.exercise_id}
            session_exercise_id={btn.session_exercise_id}
            exercise_name={btn.exercise_name}
            exercise_id={btn.exercise_id}
            sub_muscle_name={btn.sub_muscle_name}
            sub_muscle_id={btn.sub_muscle_id}
            sets={btn.sets}
          />
        ))}
      </View>
    </View>
  )
}

export default WorkoutBuild
