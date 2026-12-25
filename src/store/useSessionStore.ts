import * as Crypto from 'expo-crypto'
import { create } from 'zustand'
import { mockMuscleGroup } from '../data/mockExerciseData'
import {
  SessionExercise,
  SessionMuscleGroup,
  WorkoutSession,
} from '../types/session'

export const useSessionStore = create<WorkoutSession>((set) => ({
  session_id: null,
  status: 'Not Started',
  time_started: null,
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
      return
    }

    const selectedExercises: SessionExercise[] = []

    for (const exerciseId of selectedState.selectedExerciseIds) {
      for (const subMuscle of muscle.subMuscles) {
        const exercise = subMuscle.exercises.find(
          (item) => item.id === exerciseId,
        )
        if (!exercise) continue

        selectedExercises.push({
          session_exercise_id: Crypto.randomUUID(),
          exercise_id: exercise.id,
          exercise_name: exercise.name,
          sub_muscle_id: subMuscle.id,
          sub_muscle_name: subMuscle.name,
          sets: [],
        })
        break
      }
    }

    set((state) => {
      const existingMuscleIndex = state.exercise_list.findIndex(
        (group) => group.main_muscle_id === muscle.id,
      ) // this checks if the muscle id in selectedState exists in the exerciseList of global
      // session state, if it exists, it returns its position in the exercise_list array

      const existingExercises =
        existingMuscleIndex === -1 // if it doesnt exists
          ? [] // empty
          : state.exercise_list[existingMuscleIndex].exercises // this specifies the object in exerciseList array
      const existingExerciseIds = new Set(
        existingExercises.map((exercise) => exercise.exercise_id),
      ) // this takes all the exercise ids from that specific workout build and its saves it
      // into a new Set, thereby removing any duplicates
      const exercisesToAdd = selectedExercises.filter((exercise) => {
        // before the exercise objects are placed into sessionExercise array,
        if (existingExerciseIds.has(exercise.exercise_id)) return false
        existingExerciseIds.add(exercise.exercise_id)
        return true
        // if any of the exercises about to be placed into muscleGroup.exercises array has an id that
        // exists in new Set (exercises already placed into muscleGroup.exercises)
      })

      if (exercisesToAdd.length === 0) return {}

      if (existingMuscleIndex !== -1) {
        return {
          exercise_list: state.exercise_list.map((group, index) =>
            index === existingMuscleIndex
              ? { ...group, exercises: [...group.exercises, ...exercisesToAdd] }
              : group,
          ),
        }
      }

      const newMuscleGroup: SessionMuscleGroup = {
        main_muscle_id: muscle.id,
        main_muscle_group: muscle.name,
        exercises: exercisesToAdd,
      }

      return { exercise_list: [...state.exercise_list, newMuscleGroup] }
    })
  },

  removeBuild: (selectedBuild) => {
    set((state) => {
      const newExerciseList = state.exercise_list.filter(
        (build) => build.main_muscle_id !== selectedBuild.main_muscle_id,
      )
      return { exercise_list: newExerciseList }
    })
  },

  addSet: (setInput, sessionExerciseId) => {
    if (!sessionExerciseId) return

    const setId = Crypto.randomUUID()

    set((state) => ({
      exercise_list: state.exercise_list.map((group) => ({
        ...group,
        exercises: group.exercises.map((exercise) => {
          if (exercise.session_exercise_id !== sessionExerciseId) {
            return exercise
          }

          return {
            ...exercise,
            sets: [
              ...exercise.sets,
              {
                set_id: setId,
                set_number: setInput.set_number,
                weight: setInput.weight,
                reps: setInput.reps,
                rest_time: setInput.rest,
                tempo: setInput.tempo,
                note: setInput.note,
              },
            ],
          }
        }),
      })),
    }))
  },
}))
