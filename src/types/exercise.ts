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

export interface DropdownProps {
  expanded?: boolean
  onPress: () => void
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

export interface CheckBoxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export interface SubmitWorkoutBuild {
  onSubmit: (build: AddWorkoutState) => void
}

export interface ButtonPress {
  pressedButton: () => void
}
