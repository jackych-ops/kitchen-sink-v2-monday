import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";

const FEATURE_TYPES: Record<string, { label: string; description: string }> = {
  BoardView: { label: "Board View", description: "Running as a tab on a board. Has access to boardId and board context." },
  DashboardWidget: { label: "Dashboard Widget", description: "Running as a widget on a dashboard. May have multiple boardIds." },
  ItemView: { label: "Item View", description: "Running inside an item's side panel. Has itemId in context." },
  WorkdocAppBlock: { label: "WorkDoc App Block", description: "Embedded in a monday WorkDoc." },
  AppFeatureAiBoardMainMenuHeader: { label: "AI Board Menu", description: "AI assistant in the board header." },
  AppFeatureAiItemUpdateActions: { label: "AI Item Update", description: "AI assistant in item updates." },
  BoardMenuHeader: { label: "Board Menu Header", description: "Custom action in the board's top menu." },
  ItemMenuAction: { label: "Item Menu Action", description: "Custom action in the item's row menu (…)." },
  AppFeatureGroupMenuAction: { label: "Group Menu Action", description: "Custom action in a group's menu." },
  AppFeatureBatchAction: { label: "Batch Action", description: "Shown when multiple items are selected." },
};

const CODE = `// context.instanceType tells you where your app is running.
// Use it to adapt your UI to the feature type.

monday.get("context").then((res) => {
  const { instanceType, appFeatureType } = res.data;

  switch (instanceType) {
    case "board_view":
      // Full board context. res.data.boardId is available.
      break;
    case "dashboard":
      // Dashboard widget. res.data.boardIds may be an array.
      break;
    case "item_view":
      // Side panel. res.data.itemId is available.
      break;
  }

  // appFeatureType is the more granular version:
  // "BoardView", "DashboardWidget", "ItemView",
  // "AppFeatureAiBoardMainMenuHeader", "ItemMenuAction",
  // "AppFeatureBatchAction", etc.
});`;

export function AppFeatureKind() {
  const { context, isLoading } = useMondayContext();

  const currentType = context.appFeatureType ?? context.instanceType ?? "unknown";
  const typeInfo = FEATURE_TYPES[currentType];

  return (
    <ExampleShell
      title="App Feature Kind"
      description="One app can be installed as multiple feature types. A board view, a dashboard widget, an item side panel, a batch action button. context.appFeatureType tells you which one is currently running. Use it to conditionally render the right UI for each context rather than maintaining separate apps."
      docUrl="https://developer.monday.com/apps/docs/app-features"
      codeSnippet={CODE}
    >
      {isLoading ? (
        <p style={{ color: "var(--secondary-text-color)", fontSize: 13 }}>Loading context…</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{
            padding: "16px 20px",
            background: "var(--primary-selected-color)",
            border: "1px solid var(--primary-color)",
            borderRadius: 8,
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--primary-color)", marginBottom: 6 }}>
              Current context
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
              {typeInfo?.label ?? currentType}
            </div>
            <div style={{ fontSize: 13, color: "var(--secondary-text-color)" }}>
              {typeInfo?.description ?? "Unrecognised feature type. Check context.instanceType and context.appFeatureType."}
            </div>
          </div>

          <div>
            <div className="result-label" style={{ marginBottom: 10 }}>All feature types</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {Object.entries(FEATURE_TYPES).map(([key, val]) => (
                <div key={key} style={{
                  padding: "8px 12px",
                  background: key === currentType ? "var(--primary-selected-color)" : "var(--secondary-background-color)",
                  border: `1px solid ${key === currentType ? "var(--primary-color)" : "var(--border-color)"}`,
                  borderRadius: 6,
                  display: "flex",
                  gap: 12,
                  alignItems: "baseline",
                }}>
                  <code style={{ fontSize: 12, color: "var(--primary-color)", minWidth: 260, flexShrink: 0 }}>{key}</code>
                  <span style={{ fontSize: 12.5, color: "var(--secondary-text-color)" }}>{val.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </ExampleShell>
  );
}
