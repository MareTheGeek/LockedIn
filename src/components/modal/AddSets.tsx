import { colors } from '@/constants/theme'
import { AddSetsProps } from '@/src/types/exercise'
import { useEffect, useRef } from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ScrollViewInstance,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import FullButton from '../buttons/FullButton'
import PlusMinusButton from '../buttons/PlusMinusButton'

const AddSets = ({
  addSetState,
  exercise,
  addSetActions,
  onSubmitSets,
}: AddSetsProps) => {
  const scrollViewRef = useRef<ScrollViewInstance>(null)
  const noteInputFocused = useRef(false)

  const keyboardHeight = useSharedValue(0)
  const active = useSharedValue(true)
  const avoidView: boolean = true

  const scrollToNote = (animated = true) => {
    requestAnimationFrame(() => {
      if (noteInputFocused.current) {
        scrollViewRef.current?.scrollToEnd({ animated })
      }
    })
  }

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'
    const showSubscription = Keyboard.addListener(showEvent, (event) => {
      keyboardHeight.value = withTiming(event.endCoordinates.height, {
        duration: event.duration || 250,
      })
    })
    const hideSubscription = Keyboard.addListener(hideEvent, (event) => {
      keyboardHeight.value = withTiming(0, {
        duration: event.duration || 250,
      })
    })
    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [keyboardHeight])

  const rKeyboardPadding = useAnimatedStyle(() => {
    return {
      paddingBottom: active.value ? Math.max(0, keyboardHeight.value - 25) : 0,
    }
  })

  const form = (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className='flex-1'>
        <View className='flex-row items-center justify-between'>
          <Text className='font-poppins-medium text-5xl tracking-tight leading-0'>
            Set {addSetState.set_number}
          </Text>
          <Text className='font-poppins-medium text-2xl tracking-tight mb-1 leading-0'>
            {exercise}
          </Text>
        </View>
        <ScrollView
          className='flex-1'
          ref={scrollViewRef}
          onLayout={() => {
            if (noteInputFocused.current) scrollToNote(false)
          }}
        >
          <View className='gap-3'>
            <PlusMinusButton
              label='Weight'
              numberInput={addSetState.weight}
              unit='lbs'
              add={() => addSetActions({ type: 'ADD_WEIGHT' })}
              subtract={() => addSetActions({ type: 'SUBTRACT_WEIGHT' })}
            />
            <PlusMinusButton
              label='Reps'
              numberInput={addSetState.reps}
              unit='rps'
              add={() => addSetActions({ type: 'ADD_REP' })}
              subtract={() => addSetActions({ type: 'SUBTRACT_REP' })}
            />
            <PlusMinusButton
              label='Rest'
              numberInput={addSetState.rest}
              unit='sec'
              add={() => addSetActions({ type: 'ADD_REST' })}
              subtract={() => addSetActions({ type: 'SUBTRACT_REST' })}
            />

            <View>
              <Text className='font-poppins mb-1 text-[16px] tracking-tight'>
                Tempo
              </Text>
              <View className='flex-row h-14 justify-between gap-3'>
                <TouchableOpacity
                  className={`${addSetState.tempo === 'Normal' ? 'bg-secondary' : ''} border-1 flex-1 items-center justify-center rounded-[2px]`}
                  onPress={() => addSetActions({ type: 'SET_TEMPO' })}
                >
                  <Text
                    className={`${addSetState.tempo === 'Normal' ? 'text-primary' : ''} font-poppins-medium text-3xl tracking-tighter leading-0`}
                  >
                    Normal
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className={`${addSetState.tempo === 'Normal' ? '' : 'bg-secondary'} border-1 flex-1 items-center justify-center rounded-[2px]`}
                  onPress={() => addSetActions({ type: 'SET_TEMPO' })}
                >
                  <Text
                    className={`${addSetState.tempo === 'Normal' ? '' : 'text-primary'} font-poppins-medium text-3xl tracking-tighter leading-0`}
                  >
                    Slow
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            <View>
              <Text className='font-poppins text-[16px] tracking-tight mb-1'>
                Note
              </Text>
              <View className='border-1 rounded-[2px] justify-center min-h-14'>
                <TextInput
                  className='font-poppins text-xl tracking-tight p-3 '
                  placeholder='3rd hole, 15 degrees incline...'
                  placeholderTextColor={colors.disabled1}
                  multiline
                  onContentSizeChange={() => scrollToNote(false)}
                  onFocus={() => {
                    noteInputFocused.current = true
                    scrollToNote()
                  }}
                  onBlur={() => {
                    noteInputFocused.current = false
                  }}
                  value={addSetState.note ?? undefined}
                  onChangeText={(note) => () =>
                    addSetActions({ type: 'ADD_NOTE', payload: note })
                  }
                />
              </View>
            </View>
          </View>
        </ScrollView>

        <Animated.View className='mt-5' style={rKeyboardPadding}>
          <FullButton
            isEnabled
            buttonText='Save Set'
            buttonColor='bg-accent-3'
            onPress={onSubmitSets}
          />
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  )

  if (avoidView) return form

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className='flex-1'
    >
      {form}
    </KeyboardAvoidingView>
  )
}

export default AddSets
