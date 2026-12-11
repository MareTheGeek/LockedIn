import { icons } from '@/constants/icons'
import { SmallModalProps } from '@/src/types/exercise'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'

const SmallModal = ({
  modalTitle,
  topButtonLabel,
  bottomButtonLabel,
  topButtonLink,
  bottomButtonLink,
  closeModal,
  topButtonFn, bottomButtonFn
}: SmallModalProps) => {
  return (
    <View className='px-6 '>
      <TouchableOpacity className='mb-4 mr-auto' onPressOut={closeModal}>
        <Image
          source={icons.close}
          contentFit='contain'
          style={{ width: 32, height: 32 }}
        />
      </TouchableOpacity>
      {modalTitle && (

      <Text className='small-modal-title'>{modalTitle}</Text>
      )}

      <View className='gap-4 my-4'>
        <Link href={topButtonLink} asChild>
          <Pressable className='small-modal-btn' onPressOut={topButtonFn}>
            <Text className='small-modal-text'>{topButtonLabel}</Text>
          </Pressable>
        </Link>

        <Link href={bottomButtonLink} asChild>
          <Pressable className='small-modal-btn' onPressOut={bottomButtonFn}>
            <Text className='small-modal-text'>{bottomButtonLabel}</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  )
}

export default SmallModal
