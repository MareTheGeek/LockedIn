import { SessionExercise } from '@/src/types/session'
import { Pressable, Text, View } from 'react-native'

const WorkoutBuildExercise = ({ exercise_name, sets }: SessionExercise) => {
  return (
    <Pressable
      className={`${sets.length > 0 ? 'bg-accent-3/50' : 'bg-primary'} workout-builder-exercise-btn`}
    >
      <View className=' ml-[2px]'>
        <Text className='text-3xl font-bebas mt-[2px] '>{exercise_name}</Text>
      </View>
      <View className='bg-secondary items-center justify-center py-1 px-2 rounded-[2px]'>
        <Text className='font-poppins-medium text-[16px] tracking-tight text-primary '>
          {sets.length} Sets
        </Text>
      </View>
    </Pressable>
  )
}

export default WorkoutBuildExercise
