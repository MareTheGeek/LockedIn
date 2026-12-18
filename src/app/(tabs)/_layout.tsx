import { tabs } from '@/constants/data'
import { icons } from '@/constants/icons'
import { colors, components } from '@/constants/theme'
import BottomSheet, {
  BottomSheetRefProps,
} from '@/src/components/modal/BottomSheet'
import SmallModal from '@/src/components/modal/SmallModal'
import { Image } from 'expo-image'
import { Tabs } from 'expo-router'
import { PlatformPressable } from 'expo-router/build/react-navigation/index.js'
import { useCallback, useRef } from 'react'
import { Pressable, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const tabBar = components.tabBar

const TabLayout = () => {
  const insets = useSafeAreaInsets()
  const startSessionRef = useRef<BottomSheetRefProps>(null)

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

  const onPressStartSession = useCallback(() => {
    const isActive = startSessionRef?.current?.isActive()
    isActive
      ? startSessionRef?.current?.scrollTo(0)
      : startSessionRef?.current?.scrollTo(
          startSessionRef.current?.MAX_TRANSLATE_Y,
        )
  }, [])

  const startSessionModal = () => {
    return (
      <BottomSheet ref={startSessionRef}>
        <SmallModal
          modalFor='StartSession Home Button'
          topButtonLabel='Start Session'
          topButtonLink='/(session)/session-home'
          bottomButtonLabel='Close'
          bottomButtonLink='/(tabs)'
          topButtonFn={() => {
            onPressStartSession()
            console.log('Session Started')
          }}
          bottomButtonFn={() => {
            onPressStartSession()
            console.log('Closed')
          }}
          closeModal={onPressStartSession}
        />
      </BottomSheet>
    )
  }

  return (
    <GestureHandlerRootView className='flex-1'>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            position: 'absolute',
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
        {tabs.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.title,
              tabBarIcon: ({ focused }) => (
                <TabIcon
                  focused={focused}
                  icon={focused ? tab.iconFocused : tab.iconNotFocused}
                />
              ),
              tabBarButton:
                tab.name === 'start-session'
                  ? (props) => (
                      <PlatformPressable {...props} onPress={onPressStartSession}>
                        <Image
                          source={icons.notFocused.startSession}
                          contentFit='contain'
                          style={{ width: 50, height: 50 }}
                        />
                      </PlatformPressable>
                    )
                  : undefined,
            }}
          />
        ))}
      </Tabs>
      {startSessionModal()}
    </GestureHandlerRootView>
  )
}

export default TabLayout
