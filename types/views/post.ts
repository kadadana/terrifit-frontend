export type PostView = {
  id: string;
  userId: string;
  userName: string;
  content: string;
  picUrl?: string;
  likes: number;
  commentCount: number;
  createdAt: Date;
};
