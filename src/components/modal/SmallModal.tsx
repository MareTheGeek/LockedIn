import { SmallModalProps } from '@/src/types/exercise'
import { Link } from 'expo-router'
import { Pressable, Text, View } from 'react-native'

const SmallModal = ({
  modalTitle,
  topButtonLabel,
  bottomButtonLabel,
  topButtonLink,
  bottomButtonLink,
  topButtonFn,
  bottomButtonFn,
}: SmallModalProps) => {
  return (
    <View>
      {modalTitle && <Text className='small-modal-title'>{modalTitle}</Text>}
      <View className='gap-4 '>
        {topButtonLink ? (
          <Link href={topButtonLink} asChild>
            <Pressable className='small-modal-btn' onPressOut={topButtonFn}>
              <Text className='small-modal-text'>{topButtonLabel}</Text>
            </Pressable>
          </Link>
        ) : (
          <Pressable className='small-modal-btn' onPressOut={topButtonFn}>
            <Text className='small-modal-text'>{topButtonLabel}</Text>
          </Pressable>
        )}

        {bottomButtonLink ? (
          <Link href={bottomButtonLink} asChild>
            <Pressable className='small-modal-btn' onPressOut={bottomButtonFn}>
              <Text className='small-modal-text'>{bottomButtonLabel}</Text>
            </Pressable>
          </Link>
        ) : (
          <Pressable className='small-modal-btn' onPressOut={bottomButtonFn}>
            <Text className='small-modal-text'>{bottomButtonLabel}</Text>
          </Pressable>
        )}
      </View>
    </View>
  )
}

export default SmallModal
