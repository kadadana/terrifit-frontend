import { ProfileLocalEntity } from "./profile.local.entity";

export type UserLocalEntity = {
  id: string;
  email: string;
  password: string;
  username: string;
  createdAt: Date;
  role: "USER" | "ADMIN";
  profile?: ProfileLocalEntity;
};
