import { WorkoutLocalEntity } from "./workout.local.entity";

export type ProgramLocalEntity = {
  id: string;
  remoteId?: string;
  name: string;
  owner: {
    id: string;
    username: string;
  };
  saveCount?: number;
  picDir?: string;
  workouts?: WorkoutLocalEntity[];

  isDirty: boolean;
  isDeleted: boolean;
  lastUpdatedAt: number;
};
