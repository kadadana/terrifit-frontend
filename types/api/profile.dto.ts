import { Gender } from "../common/enum";
import { ProgramResponseDTO } from "./program.dto";

export type CreateProfileDTO = {
  username: string;
  bio?: string;
  avatarUrl?: string;
  birthDate?: Date;
  height?: number;
  weight?: number;
  gender?: Gender;
};
export type UpdateProfileDTO = Partial<CreateProfileDTO>;

export type ProfileResponseDTO = {
  id: string;
  username: string;
  bio?: string;
  avatarUrl?: string;
  birthDate?: string;
  height?: number;
  weight?: number;
  gender?: string;
  programs?: ProgramResponseDTO[];
};
