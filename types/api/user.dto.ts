export type CreateUserDTO = {
  email: string;
  password: string;
};

export type UpdateUserDTO = {
  email?: string;
  password?: string;
};

export type UserResponseDTO = {
  id: string;
  email: string;
  createdAt: Date;
};
