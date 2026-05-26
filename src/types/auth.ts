export type User = {
  id: string;
  email: string;
  username: string;
  avatarUrl?: string | null;
  level: number;
};

export type AuthSession = {
  user: User;
};

