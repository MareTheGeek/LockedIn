import {
  AddSetAction,
  AddSetState,
  AddWorkoutAction,
  AddWorkoutState,
} from '../types/exercise'

export const initialWorkoutState: AddWorkoutState = {
  selectedMainMuscleId: null,
  selectedSubMuscleId: null,
  selectedExerciseIds: [],
}

export const initialSetState: AddSetState = {
  set_number: 1,
  weight: 15,
  reps: 8,
  rest: 90,
  tempo: 'Normal',
  note: null,
}

const setConstraints = {
  minWeight: 2.5,
  maxWeight: 250,
  minRep: 1,
  maxRep: 100,
  minRest: 10,
  maxRest: 1200,
} as const

function compareMax(currentState: number, max: number, min: number) {
  if (currentState < max) return currentState + min
  return max
}

function compareMin(currentState: number, min: number) {
  if (currentState > min) return currentState - min
  return min
}

export const addSetReducer = (
  state: AddSetState,
  action: AddSetAction,
): AddSetState => {
  switch (action.type) {
    case 'INCREMENT_SET_NUM':
      return {
        ...state,
        set_number: action.payload + 1,
      }
    case 'ADD_WEIGHT':
      return {
        ...state,
        weight: compareMax(
          state.weight,
          setConstraints.maxWeight,
          setConstraints.minWeight,
        ),
      }
    case 'SUBTRACT_WEIGHT':
      return {
        ...state,
        weight: compareMin(state.weight, setConstraints.minWeight),
      }
    case 'ADD_REP':
      return {
        ...state,
        reps: compareMax(
          state.reps,
          setConstraints.maxRep,
          setConstraints.minRep,
        ),
      }
    case 'SUBTRACT_REP':
      return {
        ...state,
        reps: compareMin(state.reps, setConstraints.minRep),
      }
    case 'ADD_REST':
      return {
        ...state,
        rest: compareMax(
          state.rest,
          setConstraints.maxRest,
          setConstraints.minRest,
        ),
      }
    case 'SUBTRACT_REST':
      return {
        ...state,
        rest: compareMin(state.rest, setConstraints.minRest),
      }
    case 'SET_TEMPO':
      return { ...state, tempo: state.tempo === 'Normal' ? 'Slow' : 'Normal' }
    case 'ADD_NOTE':
      return { ...state, note: action.payload }
    case 'RESET':
      return initialSetState
    default:
      return state
  }
}

export const addWorkoutReducer = (
  state: AddWorkoutState,
  action: AddWorkoutAction,
): AddWorkoutState => {
  switch (action.type) {
    case 'SELECT_MAIN_MUSCLE':
      return {
        ...state,
        selectedMainMuscleId: action.payload,
        selectedSubMuscleId: null,
        selectedExerciseIds: [],
      }

    case 'SELECT_SUB_MUSCLE':
      return {
        ...state,
        selectedSubMuscleId: action.payload,
      }

    case 'TOGGLE_EXERCISE':
      return {
        ...state,
        selectedExerciseIds: state.selectedExerciseIds.includes(action.payload)
          ? state.selectedExerciseIds.filter((id) => id !== action.payload)
          : [...state.selectedExerciseIds, action.payload],
      }

    case 'LOAD_BUILD':
      return action.payload

    case 'RESET':
      return initialWorkoutState

    default:
      return state
  }
}
