import { icons } from '@/constants/icons'
import { colors } from '@/constants/theme'
import { MainButtonProps } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Pressable, Text, View } from 'react-native'
import Animated from 'react-native-reanimated'

const MainButton = ({ enabled=false, buttonFn  }: MainButtonProps) => {
  return (
    <Pressable
      onPress={buttonFn}
      className={`main-button ${enabled ? 'main-button-enabled' : 'main-button-disabled'}`}
    >
        <View></View>
        <Text
          className={`main-button-text ${enabled ? 'text-secondary' : 'text-disabled-1'}`}
        >
          Start Workout
        </Text>

        <View
          className={`w-14 h-14 items-center justify-center ${enabled ? 'bg-secondary' : 'bg-disabled-1'}`}
        >
          <Image
            source={icons.buttonGo}
            contentFit='contain'
            style={{ width: 24, height: 24 }}
          />
        </View>
    </Pressable>
  )
}

export default MainButton
