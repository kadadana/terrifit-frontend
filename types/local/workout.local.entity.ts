export type WorkoutLocalEntity = {
  id: string;
  remoteId?: string;
  programId: string;
  exerciseId: string;
  set: number;
  rep?: number;
  duration?: number;
  weight?: number;
  rest?: number;
  sortOrder: number;

  isDirty: boolean;
  isDeleted: boolean;
  lastUpdatedAt: number;
};
