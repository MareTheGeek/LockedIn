import { Href } from 'expo-router'
import type { SessionMuscleGroup } from './session'

export interface Exercise {
  id: string
  name: string
}

export interface SubMuscles {
  id: string
  name: string
  exercises: Exercise[]
}

export interface MainMuscle {
  id: string
  name: string
  subMuscles: SubMuscles[]
}

export type AddWorkoutState = {
  selectedMainMuscleId: string | null
  selectedSubMuscleId: string | null
  selectedExerciseIds: string[]
}

export type AddWorkoutAction =
  | { type: 'SELECT_MAIN_MUSCLE'; payload: string }
  | { type: 'SELECT_SUB_MUSCLE'; payload: string | null }
  | { type: 'TOGGLE_EXERCISE'; payload: string }
  | { type: 'RESET' }
  | { type: 'LOAD_BUILD'; payload: AddWorkoutState }

export interface CheckBoxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export type AddSetState = {
  set_number: number
  weight: number
  reps: number
  rest: number
  tempo: 'Normal' | 'Slow'
  note: string | null
}

export type AddSetAction =
  | { type: 'INCREMENT_SET_NUM'; payload: number }
  | { type: 'ADD_WEIGHT' }
  | { type: 'SUBTRACT_WEIGHT' }
  | { type: 'ADD_REP' }
  | { type: 'SUBTRACT_REP' }
  | { type: 'ADD_REST' }
  | { type: 'SUBTRACT_REST' }
  | { type: 'SET_TEMPO' }
  | { type: 'ADD_NOTE'; payload: string }
  | { type: 'RESET' }

export interface AddWokroutProps {
  addWorkoutState: AddWorkoutState
  addWorkoutActions: (action: AddWorkoutAction) => void
  // onSubmitBuild: (build: AddWorkoutState) => void
  // buildToEdit: SessionMuscleGroup | null
  // onBuildLoaded: () => void
  closeModal: () => void
}

export interface AddSetsProps {
  addSetState: AddSetState
  addSetActions: (action: AddSetAction) => void
  exercise?: string
  onSubmitSets: () => void
}

export interface ButtonPress {
  pressedButton: () => void
}

export interface SmallModalProps {
  modalFor: string
  modalTitle?: string

  topButtonLabel: string
  bottomButtonLabel: string

  topButtonLink: Href
  bottomButtonLink: Href

  topButtonFn: () => void
  bottomButtonFn: () => void
}

export interface MainButtonProps {
  enabled: boolean
  buttonFn: () => void
}
