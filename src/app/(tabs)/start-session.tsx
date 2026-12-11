import { styled } from 'nativewind'
import { Text } from 'react-native'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

const SafeAreaView = styled(RNSafeAreaView)

const StartSession = () => {
 
  return (
    <SafeAreaView className='flex-1 bg-primary p-5'>
      <Text>StartSession</Text>
    </SafeAreaView>
  )
}

export default StartSession
