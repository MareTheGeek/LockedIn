import { mockMuscleGroup } from '../data/mockExerciseData'
import { AddWorkoutState, Exercise, MainMuscle } from '../types/exercise'
import { SessionExercise, SessionMuscleGroup } from '../types/session'

export const findMuscleById = (muscleId: string): MainMuscle | undefined => {
  const muscle = mockMuscleGroup.find((item) => item.id === muscleId)
  if (muscle) return { id: muscle.id, name: muscle.name, subMuscles: [] }
  return undefined
}

export const findExerciseById = (exerciseId: string): Exercise | undefined => {
  for (const muscleGroup of mockMuscleGroup) {
    for (const subMuscle of muscleGroup.subMuscles) {
      const exercise = subMuscle.exercises.find(
        (item) => item.id === exerciseId,
      )

      if (exercise) {
        return exercise
      }
    }
  }

  return undefined
}

export const build = (
  selectedState: AddWorkoutState,
): (SessionExercise & SessionMuscleGroup) | undefined => {
  selectedState.selectedExerciseIds.forEach((exerciseId) => {
    for (const muscleGroup of mockMuscleGroup) {
      for (const subMuscle of muscleGroup.subMuscles) {
        const exercise = subMuscle.exercises.find(
          (item) => item.id === exerciseId,
        )
        if (exercise) {
          const sessionExercise = {
            session_exercise_id: '',
            main_muscle_id: muscleGroup.id,
            main_muscle_group: muscleGroup.name,
            exercises: {
              exercise_id: exercise.id,
              exercise_name: exercise.name,
              sub_muscle_id: subMuscle.id,
              sub_muscle_name: subMuscle.name,
              sets: [],
            },
          }
          return sessionExercise
        }
      }
    }
  })
  return undefined
}

export const generateSessionMuscle = (
  muscleId: string,
): SessionMuscleGroup | undefined => {
  const muscle = mockMuscleGroup.find((item) => item.id === muscleId)
  if (muscle) {
    const sessionMuscle = {
      main_muscle_id: muscle.id,
      main_muscle_group: muscle.name,
      exercises: [],
    }
    return sessionMuscle
  }
  return undefined
}

export const generateSessionExercise = (
  exerciseId: string,
): SessionExercise | undefined => {
  for (const muscleGroup of mockMuscleGroup) {
    for (const subMuscle of muscleGroup.subMuscles) {
      const exercise = subMuscle.exercises.find(
        (item) => item.id === exerciseId,
      )

      if (exercise) {
        const sessionExercise = {
          session_exercise_id: '',
          exercise_id: exercise.id,
          exercise_name: exercise.name,
          sub_muscle_id: subMuscle.id,
          sub_muscle_name: subMuscle.name,
          sets: [],
        }
        return sessionExercise
      }
    }
  }
  return undefined
}


