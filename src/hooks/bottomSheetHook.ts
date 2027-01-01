import { useCallback, useRef } from 'react'
import { BottomSheetRefProps } from '../components/modal/BottomSheet'

export function useBottomSheetControls() {
  const testRef = useRef<BottomSheetRefProps>(null)
  const sessionSettingsRef = useRef<BottomSheetRefProps>(null)
  const addWorkoutRef = useRef<BottomSheetRefProps>(null)
  const startSessionRef = useRef<BottomSheetRefProps>(null)
  const addSetsRef = useRef<BottomSheetRefProps>(null)

  const editRemoveBuildRefs = useRef(new Map<string, BottomSheetRefProps>())
  const setCardMeuRefs = useRef(new Map<string, BottomSheetRefProps>())

  const toggleSheet = useCallback(
    (ref: React.RefObject<BottomSheetRefProps | null>) => {
      const sheet = ref.current
      if (!sheet) return
      sheet.scrollTo(sheet.isActive() ? 0 : sheet.MAX_TRANSLATE_Y)
    },
    [],
  )

  const openTest = useCallback(() => toggleSheet(testRef), [toggleSheet])

  const openSessionSettings = useCallback(
    () => toggleSheet(sessionSettingsRef),
    [toggleSheet],
  )

  const openAddWorkout = useCallback(
    () => toggleSheet(addWorkoutRef),
    [toggleSheet],
  )

  const openEditRemove = useCallback((id: string) => {
    const sheet = editRemoveBuildRefs.current.get(id)
    if (!sheet) return
    sheet.scrollTo(sheet.isActive() ? 0 : sheet.MAX_TRANSLATE_Y)
  }, [])

  const openSetCardMenu = useCallback((id: string) => {
    const sheet = setCardMeuRefs.current.get(id)
    if (!sheet) return
    sheet.scrollTo(sheet.isActive() ? 0 : sheet.MAX_TRANSLATE_Y)
  }, [])

  const openStartSession = useCallback(
    () => toggleSheet(startSessionRef),
    [toggleSheet],
  )

    const openAddSets = useCallback(
      () => toggleSheet(addSetsRef),
      [toggleSheet],
    )

  return {
    testRef,
    sessionSettingsRef,
    addWorkoutRef,
    editRemoveBuildRefs,
    startSessionRef,
    addSetsRef,
    setCardMeuRefs,

    openTest,
    openSessionSettings,
    openAddWorkout,
    openEditRemove,
    openStartSession,
    openAddSets,
    openSetCardMenu
  }
}
