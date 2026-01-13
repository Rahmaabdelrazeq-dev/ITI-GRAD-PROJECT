export type RecentActivityUser = {
  id: number;
  name: string;
  email?: string;
};

export type RecentActivityDescription =
  | string
  | {
      message: string;
    };

export type RecentActivity = {
  id: number;
  action: string;
  description: RecentActivityDescription;
  created_at: string;
  user?: RecentActivityUser;
};
