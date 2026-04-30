import { WorkoutView } from "./workout";

export type ProgramActivityView = {
  id: string;
  programId: string;
  isDone: boolean;
  date: Date;
  workouts?: WorkoutView[];
};
