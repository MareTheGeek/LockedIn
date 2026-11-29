import { create } from 'zustand'
import { mockMuscleGroup } from '../data/mockExerciseData'
import { SessionMuscleGroup, WorkoutSession } from '../types/session'

export const useSessionStore = create<WorkoutSession>((set) => ({
  session_id: '',
  status: 'Not Started',
  time_started: '',
  time_ended: null,
  exercise_list: [],

  buildWorkout: (selectedState) => {
    if (selectedState.selectedExerciseIds.length === 0) {
      set({ exercise_list: [] })
      return
    }

    const muscle = mockMuscleGroup.find(
      (item) => item.id === selectedState.selectedMainMuscleId,
    )

    if (!muscle) {
      set({ exercise_list: [] })
      return
    }

    const muscleGroup: SessionMuscleGroup = {
      main_muscle_id: muscle.id,
      main_muscle_group: muscle.name,
      exercises: [],
    }

    for (const exerciseId of selectedState.selectedExerciseIds) {
      for (const subMuscle of muscle.subMuscles) {
        const exercise = subMuscle.exercises.find(
          (item) => item.id === exerciseId,
        )
        if (!exercise) continue

        muscleGroup.exercises.push({
          session_exercise_id: '',
          exercise_id: exercise.id,
          exercise_name: exercise.name,
          sub_muscle_id: subMuscle.id,
          sub_muscle_name: subMuscle.name,
          sets: [],
        })
        break
      }
    }

    // set({
    //   exercise_list: muscleGroup.exercises.length > 0 ? [muscleGroup] : [],
    // })

    set((state) => ({
      exercise_list:
        muscleGroup.exercises.length > 0
          ? [...state.exercise_list, muscleGroup]
          : [],
    }))
  },
}))
