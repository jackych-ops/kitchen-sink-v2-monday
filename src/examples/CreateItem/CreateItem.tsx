import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";
import { GroupSelect } from "@/components/GroupSelect";

const MUTATION = `mutation CreateItem(
  $boardId: ID!
  $groupId: String
  $itemName: String!
  $columnValues: JSON
) {
  create_item(
    board_id: $boardId
    group_id: $groupId
    item_name: $itemName
    column_values: $columnValues
    create_labels_if_missing: true
  ) {
    id
    name
    url
    created_at
    group { id title }
  }
}`;

const CODE = `// column_values is a JSON string of { columnId: value } pairs.
// The shape of "value" depends on the column type.

const MUTATION = \`
  mutation CreateItem(
    $boardId: ID!
    $groupId: String
    $itemName: String!
    $columnValues: JSON
  ) {
    create_item(
      board_id: $boardId
      group_id: $groupId
      item_name: $itemName
      column_values: $columnValues
      create_labels_if_missing: true  # auto-create status labels
    ) {
      id
      name
      url
    }
  }
\`;

const res = await monday.api(MUTATION, {
  variables: {
    boardId: 1234567890,
    itemName: "New item",
    columnValues: JSON.stringify({
      status: { label: "In Progress" },
      date: { date: "2025-10-01" },
      text: "Some text value",
      numbers: "42",
    }),
  },
});
const newItem = res.data.create_item;`;

type CreateResult = { create_item: { id: string; name: string; url: string; created_at: string } };

export function CreateItem() {
  const { context } = useMondayContext();
  const { data, isLoading, error, execute } = useApi<CreateResult>();
  const [groupId, setGroupId] = useState("");
  const [itemName, setItemName] = useState("New item from Kitchen Sink");
  const [columnValuesStr, setColumnValuesStr] = useState(
    JSON.stringify({ status: { label: "In Progress" } }, null, 2)
  );
  const [jsonError, setJsonError] = useState<string | null>(null);

  const effectiveBoardId = String(context.boardId ?? "");

  const handleCreate = () => {
    setJsonError(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(columnValuesStr);
    } catch {
      setJsonError("Invalid JSON in column values");
      return;
    }
    execute(MUTATION, {
      boardId: effectiveBoardId,
      groupId: groupId || undefined,
      itemName,
      columnValues: JSON.stringify(parsed),
    });
  };

  const inputStyle = {
    padding: "6px 10px",
    border: "1px solid var(--border-color)",
    borderRadius: 4,
    background: "var(--primary-background-color)",
    color: "var(--primary-text-color)",
    fontSize: 13,
    width: "100%",
  };

  return (
    <ExampleShell
      title="Create Item"
      description="Creates an item on a board. Column values are passed as a JSON string where each key is a column ID and the value shape depends on the column type. Add create_labels_if_missing: true if you're setting status values that might not already exist in the board's label configuration."
      docUrl="https://developer.monday.com/api-reference/reference/items#create-an-item"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 480 }}>
        {effectiveBoardId && (
          <div style={{ fontSize: 12, color: "var(--secondary-text-color)" }}>
            Board: <strong>{effectiveBoardId}</strong> (from context)
          </div>
        )}

        <div className="field-group">
          <div className="field-label">Group (optional)</div>
          <GroupSelect value={groupId} onChange={setGroupId} />
        </div>

        <div className="field-group">
          <div className="field-label">Item name</div>
          <input
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div className="field-group">
          <div className="field-label">Column values (JSON)</div>
          <textarea
            value={columnValuesStr}
            onChange={(e) => setColumnValuesStr(e.target.value)}
            rows={5}
            style={{ ...inputStyle, fontFamily: "monospace", fontSize: 12, resize: "vertical" }}
          />
        </div>

        <Button
          onClick={handleCreate}
          kind="primary"
          size="small"
          loading={isLoading}
          disabled={!effectiveBoardId || !itemName}
        >
          Create item
        </Button>

        {jsonError && <div className="error-box">{jsonError}</div>}
        {error && <div className="error-box">{error}</div>}
        {data?.create_item && (
          <div className="success-box">
            Created item <strong>{data.create_item.name}</strong> (ID: {data.create_item.id})
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
