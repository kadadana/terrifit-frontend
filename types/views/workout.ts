export type WorkoutView = {
  id: string;
  programId: string;
  exerciseId: string;
  exerciseName: string;
  set?: number;
  rep?: number;
  duration?: number;
  weight?: number;
  rest?: number;
  sortOrder: number;
};
