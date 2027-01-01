import { AddSetState, AddWorkoutState } from './exercise'

export interface WorkoutSession {
  session_id: string | null
  status: 'Not Started' | 'In Progress' | 'Completed' | 'Ended'
  time_started: string | null
  time_ended: string | null
  exercise_list: SessionMuscleGroup[]

  buildWorkout: (selectedState: AddWorkoutState) => void
  removeBuild: (selectedBuild: SessionMuscleGroup) => void
  addSet: (setInput: AddSetState, currSessExIdSreen: string | null) => void
  removeSet: (workoutSet: WorkoutSet) => void
  startWorkout: () => void
  endSession: () => void
}

export interface SessionMuscleGroup {
  main_muscle_id: string
  main_muscle_group: string
  exercises: SessionExercise[]
}

export interface SessionExercise {
  session_exercise_id: string

  sub_muscle_id: string
  sub_muscle_name: string

  exercise_id: string
  exercise_name: string

  sets: WorkoutSet[]
}

export interface WorkoutSet {
  set_id: string
  set_number: number
  weight: number
  reps: number
  rest_time: number
  tempo: 'Normal' | 'Slow'
  note: string | null
  // created_at: string
}

export interface SessionStatusIslandProps {
  totalExercise: number
  onPressSettings: () => void
}
