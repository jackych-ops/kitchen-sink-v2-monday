export type MondayContext = {
  boardId?: number;
  boardIds?: number[];
  workspaceId?: number;
  theme?: "light" | "dark" | "black" | "hacker_mode";
  user?: {
    id: number;
    isAdmin: boolean;
    isGuest: boolean;
    isViewOnly: boolean;
  };
  account?: { id: string };
  instanceId?: number;
  instanceType?: string;
  appFeatureType?: string;
};

export type Board = {
  id: string;
  name: string;
  description: string | null;
  board_kind: string;
  state: string;
  permissions: string;
  workspace?: { id: string; name: string };
  columns?: Column[];
  groups?: Group[];
  items_count?: number;
};

export type Group = {
  id: string;
  title: string;
  color: string;
  position: string;
};

export type Column = {
  id: string;
  title: string;
  type: string;
  description: string | null;
  settings_str: string;
};

export type Item = {
  id: string;
  name: string;
  state: string;
  created_at: string;
  updated_at: string;
  group?: Group;
  column_values?: ColumnValue[];
  creator?: { id: string; name: string };
};

export type ColumnValue = {
  id: string;
  column: { title: string; type: string };
  text: string | null;
  value: string | null;
};

export type Update = {
  id: string;
  body: string;
  created_at: string;
  creator?: { id: string; name: string; photo_thumb_small: string };
};

export type Webhook = {
  id: string;
  board_id: string;
  event: string;
  config: string | null;
};

export type MondayApiResponse<T> = {
  data: T;
  errors?: Array<{ message: string }>;
};
