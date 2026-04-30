export type CreateWorkoutDTO = {
  programId?: string;
  exerciseId?: string;
  set?: number;
  rep?: number;
  duration?: number;
  weight?: number;
  rest?: number;
  sortOrder: number;
};

export type UpdateWorkoutDTO = Partial<Omit<CreateWorkoutDTO, "programId">> & {
  sortOrder: number;
};

export type WorkoutResponseDTO = {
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
