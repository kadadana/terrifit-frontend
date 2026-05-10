export enum MuscleGroup {
  ALL = "all",
  CHEST = "chest",
  BACK = "back",
  LEGS = "legs",
  ARMS = "arms",
  SHOULDERS = "shoulders",
  CORE = "core",
}

export enum Gender {
  MALE = "male",
  FEMALE = "female",
}

export enum RelStatus {
  FOLLOWED = "followed",
  BLOCKED = "blocked",
}

export enum ExerciseType {
  TIME = "time",
  REPETITION = "repetition",
}

export enum ExerciseTypeIcon {
  TIME = "time-outline",
  REPETITION = "repeat",
}

//TODO: #FRONTEND - create your own icons for these instead of using Ionicons, and update the enum accordingly
export enum ExerciseMuscleGroupIcon {
  CHEST = "barbell",
  BACK = "body",
  LEGS = "walk",
  ARMS = "hand-left",
  SHOULDERS = "shield-checkmark",
  CORE = "fitness",
}
