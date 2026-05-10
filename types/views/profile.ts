import { Gender } from "../common/enum";
import { ProgramView } from "./ProgramView";

export type ProfileView = {
  id: string;
  username: string;
  bio?: string;
  avatarUrl?: string;
  gender: Gender;
  birthDate?: Date;
  height?: number;
  weight?: number;
  programs?: ProgramView[];
};
