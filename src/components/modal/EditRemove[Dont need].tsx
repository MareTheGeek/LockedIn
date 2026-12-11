import { ButtonPress, EditRemoveButtons } from '@/src/types/exercise'
import { SessionMuscleGroup } from '@/src/types/session'
import { Pressable, Text, View } from 'react-native'

const EditRemove = ({
  main_muscle_group,
  onEdit,
  onRemove,
}: SessionMuscleGroup & EditRemoveButtons) => {
  return (
    <View className='bg-primary border-2 p-5 rounded-[2px] gap-3'>
      <Pressable
        className='p-2 border-2 rounded-[2px] shadow-[-3px_3px_0px_rgba(0,0,0,1)] active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all bg-primary'
        onPress={onEdit}
      >
        <Text className='text-3xl font-bebas-bold text-center'>
          Edit {main_muscle_group}
        </Text>
      </Pressable>
      <Pressable
        className='p-2 border-2 rounded-[2px] shadow-[-3px_3px_0px_rgba(0,0,0,1)] active:shadow-[0px_0px_0px_rgba(0,0,0,1)] transition-all bg-accent-2 mb-1'
        onPress={onRemove}
      >
        <Text className='text-3xl font-bebas-bold  text-center'>Remove</Text>
      </Pressable>
    </View>
  )
}

export default EditRemove
