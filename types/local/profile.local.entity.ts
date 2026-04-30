export type ProfileLocalEntity = {
  id: string;
  username: string;
  bio?: string;
  avatarUrl?: string;
  birthDate?: string;
  height?: number;
  weight?: number;
  gender?: string;

  isDirty: boolean;
  isDeleted: boolean;
  lastUpdatedAt: number;
};
