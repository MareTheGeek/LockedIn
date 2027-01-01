import { icons } from '@/constants/icons'
import { colors } from '@/constants/theme'
import { useSessionStore } from '@/src/store/useSessionStore'
import { ButtonPress } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Text, TouchableOpacity, View } from 'react-native'
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated'

const SessionStatusIsland = ({ pressedButton }: ButtonPress) => {
  const { status, exercise_list } = useSessionStore()
  const totalExercise = exercise_list.reduce(
    (total, group) => total + group.exercises.length,
    0,
  )

  const exerciseWithSets = exercise_list.reduce(
    (total, group) =>
      total + group.exercises.filter((exercise) => exercise.sets.length > 0).length,
    0,
  )

  const progressBar = useSharedValue(0)

  const displayStatus =
    status === 'Ended'
      ? 'Ended'
      : totalExercise > 0 && exerciseWithSets === totalExercise
        ? 'Completed'
        : status === 'In Progress' || exerciseWithSets > 0
          ? 'In Progress'
          : 'Not Started'

  const rProgressBar = useAnimatedStyle(() => {
    if (!((exerciseWithSets / totalExercise) * 100)) {
      progressBar.value = withSpring(0, { damping: 120 })
    } else {
      progressBar.value = withSpring((exerciseWithSets / totalExercise) * 100, {
        damping: 1200,
      })
    }
    return {
      width: `${progressBar.value}%`,
      opacity: progressBar.value < 1 ? 0 : 1,
      backgroundColor:
        progressBar.value > 99
          ? withTiming(colors.accent3, { duration: 100 })
          : withTiming(colors.accent1, { duration: 100 }),
    }
  })


  const sessionStatus = (status: string) => {
    switch (status) {
      case 'Not Started':
        return (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            className='session-island-status bg-disabled-2 ring-disabled-1'
          >
            <Text className='session-island-status-text text-disabled-1'>
              {status}
            </Text>
          </Animated.View>
        )
      case 'In Progress':
        return (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            className='session-island-status bg-accent-1/50 ring-accent-1'
          >
            <Text className='session-island-status-text text-accent-1'>
              {status}
            </Text>
          </Animated.View>
        )
      case 'Completed':
        return (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            className='session-island-status bg-accent-3/50 ring-accent-3'
          >
            <Text className='session-island-status-text text-accent-3'>
              {status}
            </Text>
          </Animated.View>
        )
      case 'Ended':
        return (
          <Animated.View
            entering={FadeIn}
            exiting={FadeOut}
            className='session-island-status bg-accent-2/50 ring-accent-2'
          >
            <Text className='session-island-status-text text-accent-2'>
              {status}
            </Text>
          </Animated.View>
        )
      default:
        return
    }
  }

  return (
    <View className='session-island'>
      <View className='session-island-header'>
        <Text className='session-island-header-text'>Session Status</Text>
        {sessionStatus(displayStatus)}
      </View>

      <View className='bg-disabled-1 mt-3 pt-[3px] pb-[5px] pl-[5px] pr-[3px] rounded-[2px] w-full'>
        <Animated.View
          className='h-3  border-[2px] ring-secondary shadow-[-2px_2px_0px_rgba(0,0,0,1)]  rounded-[2px]'
          style={rProgressBar}
        ></Animated.View>
      </View>

      <View className='session-island-details-container'>
        <View className='session-island-details'>
          <View className='session-island-exercise-done mr-4'>
            <View className='session-island-exercise-icon'>
              <Image
                source={icons.exercise}
                contentFit='contain'
                style={{ width: 20, height: 20 }}
              />
            </View>
            <Text className='session-island-exercise-number'>
              {totalExercise}
            </Text>
            <Text className='session-island-exercise-label'>Exercise</Text>
          </View>

          <View className='session-island-exercise-done'>
            <View className='session-island-exercise-icon'>
              <Image
                source={icons.checkmark}
                contentFit='contain'
                style={{ width: 16, height: 20 }}
              />
            </View>
            <Text className='session-island-exercise-number'>
              {exerciseWithSets}
            </Text>
            <Text className='session-island-exercise-label'>Done</Text>
          </View>
        </View>

        <TouchableOpacity
          className='session-island-settings'
          onPressOut={pressedButton}
        >
          <Image
            source={icons.settings}
            contentFit='contain'
            style={{ width: 20, height: 20 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default SessionStatusIsland
