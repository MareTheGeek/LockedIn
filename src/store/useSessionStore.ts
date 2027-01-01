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

  startWorkout: () => {
    set((state) => {
      return {
        ...state,
        status: state.exercise_list.length > 0 ? 'In Progress' : 'Not Started',
      }
    })
  },

  endSession: () => {
    set({ status: 'Not Started' })
  },

  buildWorkout: (selectedState) => {
    const muscle = mockMuscleGroup.find(
      (item) => item.id === selectedState.selectedMainMuscleId,
    )

    if (!muscle) {
      return
    }

    if (selectedState.selectedExerciseIds.length === 0) {
      set((state) => ({
        exercise_list: state.exercise_list.filter(
          (group) => group.main_muscle_id !== muscle.id,
        ),
      }))
      return
    }

    const selectedExercises: SessionExercise[] = [] // incoming exercises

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
      )

      const existingExercises =
        existingMuscleIndex === -1
          ? []
          : state.exercise_list[existingMuscleIndex].exercises
      const existingExercisesById = new Map(
        existingExercises.map((exercise): [string, SessionExercise] => [
          exercise.exercise_id,
          exercise,
        ]),
      )
      const synchronizedExercises = selectedExercises.map(
        (exercise) =>
          existingExercisesById.get(exercise.exercise_id) ?? exercise,
      )

      if (existingMuscleIndex !== -1) {
        return {
          exercise_list: state.exercise_list.map((group, index) =>
            index === existingMuscleIndex
              ? { ...group, exercises: synchronizedExercises }
              : group,
          ),
        }
      }

      const newMuscleGroup: SessionMuscleGroup = {
        main_muscle_id: muscle.id,
        main_muscle_group: muscle.name,
        exercises: synchronizedExercises,
      }
      return {
        exercise_list: [...state.exercise_list, newMuscleGroup],
      }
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

  removeSet: (workoutSet) => {
    set((state) => ({
      exercise_list: state.exercise_list.map((group) => ({
        ...group,
        exercises: group.exercises.map((ex) => {
          return {
            ...ex,
            sets: ex.sets
              .filter((sete) => sete.set_id !== workoutSet.set_id)
              .map((s, i) => ({ ...s, set_number: i + 1 })),
          }
        }),
      })),
    }))
  },
}))
