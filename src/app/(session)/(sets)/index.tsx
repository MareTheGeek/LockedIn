import AddSets from '@/src/components/modal/AddSets'
import { useSessionStore } from '@/src/store/useSessionStore'
import { Link } from 'expo-router'
import { View } from 'react-native'

const App = () => {
  const { exercise_list } = useSessionStore()

  return (
    <AddSets />
  )
}

export default App
