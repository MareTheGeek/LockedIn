import { useSessionStore } from '@/src/store/useSessionStore'
import { Text, View } from 'react-native'

const App = () => {
  const { exercise_list } = useSessionStore()

  return (
    <View>
      <Text>index</Text>
    </View>
  )
}

export default App
