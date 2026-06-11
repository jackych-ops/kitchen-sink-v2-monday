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
    label: "SDK & Context",
    examples: [
      { id: "app-context", title: "App Context" },
      { id: "sdk-actions", title: "SDK Actions" },
      { id: "listen-events", title: "Listen to Events" },
      { id: "storage-api", title: "Storage API" },
    ],
  },
  {
    label: "Queries",
    examples: [
      { id: "get-boards", title: "Get Boards" },
      { id: "get-items", title: "Get Items" },
      { id: "column-values", title: "Column Values" },
    ],
  },
  {
    label: "Mutations",
    examples: [
      { id: "create-item", title: "Create Item" },
      { id: "update-column", title: "Update Column" },
      { id: "create-update", title: "Create Update" },
    ],
  },
  {
    label: "Webhooks",
    examples: [
      { id: "webhooks", title: "Webhook Setup", badge: "Make" },
    ],
  },
];
