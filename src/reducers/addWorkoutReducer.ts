import { AddWorkoutAction, AddWorkoutState } from '../types/exercise'

export const initialState: AddWorkoutState = {
  selectedMainMuscleId: null,
  selectedSubMuscleId: null,
  selectedExerciseIds: [],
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
      return initialState

    default:
      return state
  }
}
