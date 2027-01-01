import { icons } from '@/constants/icons'
import { SessionMuscleGroup } from '@/src/types/session'
import { Image } from 'expo-image'
import { useCallback } from 'react'
import { Pressable, Text, View } from 'react-native'
import Animated, {
  FadeInUp,
  FadeOutUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import WorkoutBuildExercise from '../buttons/WorkoutBuildExercise'

const WorkoutBuild = ({
  main_muscle_group,
  main_muscle_id,
  exercises,
  pressedButton,
}: SessionMuscleGroup & { pressedButton: (id: string) => void }) => {
  const active = useSharedValue(false)
  const toggle = useCallback(() => {
    return (active.value = !active.value)
  }, [])
  const dropHeight = { before: 78, after: 500 }
  const dropdownHeight = useSharedValue(dropHeight.before)
  const rDropdown = useAnimatedStyle(() => {
    if (active.value) {
      dropdownHeight.value = withSpring(dropHeight.after, {
        damping: 120,
      })
    } else {
      dropdownHeight.value = withSpring(dropHeight.before, { damping: 120 })
    }
    return {
      maxHeight: dropdownHeight.value,
    }
  })

  return (
    <Animated.View
      entering={FadeInUp}
      exiting={FadeOutUp}
      className='border-2 rounded-[2px] p-4 overflow-hidden '
      style={rDropdown}
    >
      <View className='flex-row justify-between items-center'>
        <View>
          <Text className='text-4xl font-bebas-bold leading-8'>
            {main_muscle_group}
          </Text>
          <Text className='font-poppins text-xl tracking-tight leading-5'>
            {exercises.length} Exercise
          </Text>
        </View>
        <View className='flex-row gap-2'>
          <Pressable
            className='workout-builder-option-btn bg-primary'
            onPress={toggle}
          >
            <Image
              source={icons.expand}
              contentFit='contain'
              style={{ width: 14, height: 14 }}
            />
          </Pressable>
          <Pressable
            className='workout-builder-option-btn bg-accent-1 '
            onPress={() => pressedButton(main_muscle_id)}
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
    </Animated.View>
  )
}

export default WorkoutBuild
