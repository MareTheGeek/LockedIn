import { icons } from '@/constants/icons'
import { colors, components } from '@/constants/theme'
import { useSessionActions } from '@/src/context/sessionContext'
import { useSessionStore } from '@/src/store/useSessionStore'
import { Image } from 'expo-image'
import { Tabs, useGlobalSearchParams, useRouter } from 'expo-router'
import { PlatformPressable } from 'expo-router/build/react-navigation/index.js'
import { View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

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
  const { openAddSets } = useSessionActions()

  const exerciseIds = exercise_list.flatMap((group) =>
    group.exercises.flatMap((ex) => ex.session_exercise_id),
  )
  const { id: currentScreenExId } = useGlobalSearchParams<{ id: string }>()
  const currentScreenExPos = exerciseIds.indexOf(currentScreenExId ?? '')
  

  const navigateExerScreen = (direction: number) => {
    if (exerciseIds.length === 0) return
    const nextPrevPos = currentScreenExPos + direction
    if (nextPrevPos < 0 || nextPrevPos >= exerciseIds.length) return
    router.push({
      pathname: '/(session)/(sets)/exercises/[id]',
      params: { id: exerciseIds[nextPrevPos] },
    })
  }

  return (
    <GestureHandlerRootView className='flex-1'>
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
              <PlatformPressable {...props} onPress={openAddSets}>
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
              <PlatformPressable
                {...props}
                onPress={() => navigateExerScreen(1)}
              >
                <TabIcon focused={false} icon={icons.next} />
              </PlatformPressable>
            ),
          }}
        />
      </Tabs>
    </GestureHandlerRootView>
  )
}
export default SetsTabLayout
