import { icons } from '@/constants/icons'
import { colors } from '@/constants/theme'
import {
  addSetReducer,
  initialSetState,
} from '@/src/reducers/addWorkoutReducer'
import { Image } from 'expo-image'
import { useReducer } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import FullButton from '../buttons/FullButton'
import PlusMinusButton from '../buttons/PlusMinusButton'

const AddSets = () => {
  const [setState, dispatch] = useReducer(addSetReducer, initialSetState)

  return (
    <View className='px-5 flex-1 '>
      <TouchableOpacity className=' ml-auto'>
        <Image
          source={icons.close}
          contentFit='contain'
          style={{ width: 32, height: 32 }}
        />
      </TouchableOpacity>
      <Text className='font-poppins-medium text-5xl tracking-tight py-1 leading-0'>
        Set 1
      </Text>

      <View className=' gap-3'>
        <PlusMinusButton
          label='Weight'
          numberInput={setState.weight}
          unit='lbs'
          add={() => dispatch({ type: 'ADD_WEIGHT' })}
          subtract={() => dispatch({ type: 'SUBTRACT_WEIGHT' })}
        />
        <PlusMinusButton
          label='Reps'
          numberInput={setState.reps}
          unit='rps'
          add={() => dispatch({ type: 'ADD_REP' })}
          subtract={() => dispatch({ type: 'SUBTRACT_REP' })}
        />
        <PlusMinusButton
          label='Rest'
          numberInput={setState.rest}
          unit='sec'
          add={() => dispatch({ type: 'ADD_REST' })}
          subtract={() => dispatch({ type: 'SUBTRACT_REST' })}
        />

        <View>
          <Text className='font-poppins mb-1 text-[16px] tracking-tight'>
            Tempo
          </Text>
          <View className='flex-row h-14 justify-between gap-3'>
            <TouchableOpacity
              className={`${setState.tempo === 'Normal' ? 'bg-secondary' : ''} border-1 flex-1 items-center justify-center rounded-[2px]`}
              onPress={() => dispatch({ type: 'SET_TEMPO' })}
            >
              <Text
                className={`${setState.tempo === 'Normal' ? 'text-primary' : ''} font-poppins-medium text-3xl tracking-tighter leading-0`}
              >
                Normal
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`${setState.tempo === 'Normal' ? '' : 'bg-secondary'} border-1 flex-1 items-center justify-center rounded-[2px]`}
              onPress={() => dispatch({ type: 'SET_TEMPO' })}
            >
              <Text
                className={`${setState.tempo === 'Normal' ? '' : 'text-primary'} font-poppins-medium text-3xl tracking-tighter leading-0`}
              >
                Slow
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View>
          <Text className='font-poppins mb-1 text-[16px] tracking-tight'>
            Note
          </Text>
          <View className='border-1 rounded-[2px] justify-center min-h-14 p-3 pt-2 mb-3 '>
            <TextInput
              className='font-poppins text-xl tracking-tight '
              placeholder='3rd hole, 15 degrees incline...'
              placeholderTextColor={colors.disabled1}
              // multiline={true}
              value={setState.note}
              onChangeText={(note) =>
                dispatch({ type: 'ADD_NOTE', payload: note })
              }
            />
          </View>
        </View>

        <FullButton
          buttonText='Save Set'
          buttonColor='bg-accent-3'
          onPress={() => console.log(setState)}
        />
      </View>
    </View>
  )
}

export default AddSets
