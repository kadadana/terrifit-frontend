import { CreateWorkoutDTO, WorkoutResponseDTO } from "./workout.dto";

export type CreateProgramActivityDTO = {
  id: string;
  isDone?: boolean;
  date: Date;
  workouts: CreateWorkoutDTO[];
};

export type UpdateProgramActivityDTO = Partial<CreateProgramActivityDTO> & {
  id: string;
};

export type ProgramActivityResponseDTO = {
  id: string;
  isDone?: boolean;
  date: Date;
  workouts: WorkoutResponseDTO[];
};
