export type ExampleConfig = {
  id: string;
  title: string;
  badge?: string;
};

export type ExampleCategory = {
  label: string;
  examples: ExampleConfig[];
};

export const EXAMPLE_CATEGORIES: ExampleCategory[] = [
  {
    label: "Start here",
    examples: [
      { id: "concepts", title: "How it all works" },
    ],
  },
  {
    label: "SDK",
    examples: [
      { id: "app-context", title: "App Context" },
      { id: "app-feature-kind", title: "App Feature Kind" },
      { id: "sdk-actions", title: "SDK Actions" },
      { id: "listen-events", title: "Listen to Events" },
      { id: "listen-board-filter", title: "Listen to Board Filter" },
      { id: "storage-api", title: "Storage API" },
      { id: "app-settings", title: "App Settings" },
    ],
  },
  {
    label: "GraphQL API: Queries",
    examples: [
      { id: "get-workspaces", title: "Get Workspaces" },
      { id: "get-boards", title: "Get Boards" },
      { id: "get-items", title: "Get Items" },
      { id: "get-updates", title: "Get Updates" },
      { id: "column-values", title: "Column Values" },
      { id: "get-subitems", title: "Get Subitems" },
    ],
  },
  {
    label: "GraphQL API: Mutations",
    examples: [
      { id: "create-item", title: "Create Item" },
      { id: "update-column", title: "Update Column" },
      { id: "create-update", title: "Create Update" },
      { id: "delete-item", title: "Delete Item" },
      { id: "subitems", title: "Manage Subitems" },
      { id: "upload-file", title: "Upload File" },
    ],
  },
  {
    label: "Webhooks",
    examples: [
      { id: "webhooks", title: "Webhook Setup", badge: "Make" },
    ],
  },
];
