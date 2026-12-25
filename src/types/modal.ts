import { SessionExercise, SessionMuscleGroup } from "./session"

export interface AppModalProps {
  modalOpen: boolean
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>
  onPress: () => void
}

export interface PlusMinusProps {
  label: string
  numberInput: number
  unit: string
  add: () => void
  subtract: () => void
}

export interface FullButtonProps {
  isEnabled: boolean
  buttonText: string
  buttonColor: string
  onPress: () => void
}


export interface SessionContextProps {
  openAddWorkout: () => void
  openEditRemove: (id: string) => void
  openAddSets: () => void
}

