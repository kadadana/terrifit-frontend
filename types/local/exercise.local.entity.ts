import { MuscleGroup } from "../common/enum";

export type ExerciseLocalEntity = {
  id: string;
  name: string;
  category: string;
  muscleGroup: MuscleGroup | string;
  type: string;
  description?: string;
  animation?: string;
};
