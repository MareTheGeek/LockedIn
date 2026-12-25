import {
  MainMuscle,
  SubMuscles,
} from '@/src/types/exercise'
import { Pressable, Text } from 'react-native'

type MuscleSubMuscleProps1 = MainMuscle | SubMuscles

export interface MuscleSubMuscleProps2 {
  onSelectMuscle: () => void
}

const MuscleSubMuscle = ({
  name,
  onSelectMuscle,
}: MuscleSubMuscleProps1 & MuscleSubMuscleProps2) => {
  return (
    <Pressable className='muscle-subMuscle-btn' onPress={onSelectMuscle}>
      <Text className='muscle-subMuscle-text'>{name}</Text>
    </Pressable>
  )
}

export default MuscleSubMuscle
