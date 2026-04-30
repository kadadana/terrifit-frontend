import { CreateUserDTO } from "@/types/api/user.dto";
import { create } from "zustand";
import { CreateProfileDTO } from "../types/api/profile.dto";

interface CreateAccountState {
  user: Partial<CreateUserDTO>;
  profile: Partial<CreateProfileDTO>;

  updateUser: (data: Partial<CreateUserDTO>) => void;
  updateProfile: (data: Partial<CreateProfileDTO>) => void;

  resetStore: () => void;
}

export const useCreateAccountStore = create<CreateAccountState>((set) => ({
  user: {},
  profile: {},

  updateUser: (data) =>
    set((state) => ({
      user: { ...state.user, ...data },
    })),

  updateProfile: (data) =>
    set((state) => ({
      profile: { ...state.profile, ...data },
    })),

  resetStore: () =>
    set({
      user: {},
      profile: {},
    }),
}));
