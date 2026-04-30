import { Gender } from "../common/enum";
import { ProgramView } from "./program";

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
