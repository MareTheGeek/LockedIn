import { icons } from '@/constants/icons'
import { colors, components } from '@/constants/theme'
import { useSessionStore } from '@/src/store/useSessionStore'
import { Image } from 'expo-image'
import { Tabs, useGlobalSearchParams, useRouter } from 'expo-router'
import { PlatformPressable } from 'expo-router/build/react-navigation/index.js'
import { View } from 'react-native'

const tabBar = components.tabBar

const TabIcon = ({ icon }: TabIconProps) => {
  return (
    <View className='tabs-icon'>
      <View className='tabs-pill'>
        <Image
          source={icon}
          contentFit='contain'
          style={{ width: 24, height: 24 }}
        />
      </View>
    </View>
  )
}

const SetsTabLayout = () => {
  const router = useRouter()
  const { exercise_list } = useSessionStore()

  const exerciseIds = exercise_list.flatMap((group) =>
    group.exercises.flatMap((ex) => ex.session_exercise_id),
  ) // get array list of exercises selected

  const { id: currentScreenExId } = useGlobalSearchParams<{ id: string }>()
  // get the [id] of exercise currently being displayed on the screen

  const currentScreenExPos = exerciseIds.indexOf(currentScreenExId ?? '')
  // get the array position of the currently displayed exercise screen in the exercise list

  const navigateExerScreen = (direction: number) => {
    if (exerciseIds.length === 0) return
    // if there are no selected exercises, do nothing

    const nextPrevPos = currentScreenExPos + direction

    if (nextPrevPos < 0 || nextPrevPos >= exerciseIds.length) return
    // if the next/prev position is set to negative (exerciseId not in exercise_list) or
    // if the next/prev pos is set to a number that is more than total exercises,
    // do noting

    router.push({
      pathname: '/(session)/(sets)/exercises/[id]',
      params: { id: exerciseIds[nextPrevPos] },
    })
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          // position: 'absolute',
          // bottom: Math.max(insets.bottom, tabBar.horizontalInset),
          height: tabBar.height,
          paddingHorizontal: tabBar.horizontalInset,
          // marginHorizontal: tabBar.horizontalInset,
          // borderRadius: tabBar.radius,
          backgroundColor: colors.primary,
          borderTopWidth: 0,
          elevation: 0,
          // display: 'none'
        },
        tabBarItemStyle: {
          paddingVertical: tabBar.height / 2 - tabBar.iconFrame,
        },
        tabBarIconStyle: {
          width: tabBar.iconFrame,
          height: tabBar.iconFrame,
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name='sessions'
        options={{
          tabBarButton: (props) => (
            <PlatformPressable
              {...props}
              onPress={() => navigateExerScreen(-1)}
            >
              <TabIcon focused={false} icon={icons.previous} />
            </PlatformPressable>
          ),
        }}
      />
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarButton: (props) => (
            <PlatformPressable {...props}>
              <Image
                source={icons.notFocused.startSession}
                contentFit='contain'
                style={{ width: 50, height: 50 }}
              />
            </PlatformPressable>
          ),
        }}
      />
      <Tabs.Screen
        name='exercises/[id]'
        options={{
          tabBarButton: (props) => (
            <PlatformPressable {...props} onPress={() => navigateExerScreen(1)}>
              <TabIcon focused={false} icon={icons.next} />
            </PlatformPressable>
          ),
        }}
      />
    </Tabs>
  )
}
export default SetsTabLayout
