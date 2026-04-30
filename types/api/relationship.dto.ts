export type CreateRelationshipDTO = {
  senderId: string;
  receiverId: string;
  status?: string;
};

export type UpdateRelationshipDTO = Partial<CreateRelationshipDTO> & {};

export type RelationshipResponseDTO = {
  id: string;
  senderId: string;
  receiverId: string;
  status: string;
  createdAt: Date;
};
