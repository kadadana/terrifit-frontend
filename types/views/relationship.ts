import { RelStatus } from "../common/enum";

export type RelationshipView = {
  id: string;
  senderId: string;
  receiverId: string;
  status: RelStatus;
  createdAt: Date;
};
