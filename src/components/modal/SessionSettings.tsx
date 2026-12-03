import { icons } from '@/constants/icons'
import { ButtonPress } from '@/src/types/exercise'
import { AppModalProps } from '@/src/types/modal'
import { Image } from 'expo-image'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'

const SessionSettings = ({ pressedButton }: ButtonPress) => {
  const clicky = () => {
    console.log('hello')
  }

  return (
    <View className='px-5 '>
      <TouchableOpacity
        className='mb-4 mr-auto'
        onPress={pressedButton}
      >
        <Image
          source={icons.close}
          contentFit='contain'
          style={{ width: 32, height: 32 }}
        />
      </TouchableOpacity>
      <Text className='session-settings-text'>Current Session</Text>
      <Pressable className='view-workout-btn' onPress={clicky}>
        <Text className='view-workout-text'>View Workout</Text>
      </Pressable>
      <Pressable className='end-workout-btn' onPress={clicky}>
        <Text className='end-workout-text'>End Session</Text>
      </Pressable>
    </View>
  )
}

export default SessionSettings
