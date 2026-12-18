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
  buttonText: string
    buttonColor: string
    onPress: () => void
}
