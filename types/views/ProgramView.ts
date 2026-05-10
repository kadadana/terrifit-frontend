import { WorkoutView } from "./workout";

export type ProgramView = {
  id: string;
  name: string;
  description?: string;
  owner: {
    id: string;
    username: string;
  };
  saveCount: number;
  picDir?: string;
  createdAt: Date;
  isPublic: boolean;

  workouts?: WorkoutView[];
};
