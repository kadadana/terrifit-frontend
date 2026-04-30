import { CreateWorkoutDTO, WorkoutResponseDTO } from "./workout.dto";

export type CreateProgramDTO = {
  name: string;
  description?: string;
  ownerId?: string;
  isPublic?: boolean;
  picDir?: string;
  workouts?: CreateWorkoutDTO[];
};

export type UpdateProgramDTO = Partial<Omit<CreateProgramDTO, "ownerId">> & {
  id: string;
};

export type ProgramResponseDTO = {
  id: string;
  name: string;
  description?: string;
  owner_id: number;
  ownerUsername: string;
  saveCount: number;
  created_at: Date;
  picDir: string;
  isPublic: boolean;
  workouts?: WorkoutResponseDTO[];
};
