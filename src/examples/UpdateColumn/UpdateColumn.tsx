import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";

const MUTATION = `mutation UpdateColumn($boardId: ID!, $itemId: ID!, $columnValues: JSON!) {
  change_multiple_column_values(
    board_id: $boardId
    item_id: $itemId
    column_values: $columnValues
    create_labels_if_missing: true
  ) {
    id
    name
    column_values {
      id
      text
      column { title type }
    }
  }
}`;

const CODE = `// change_multiple_column_values updates one or more columns at once.
// The column_values JSON shape varies by type:

const columnValues = {
  // Status column
  status: { label: "Done" },

  // Text column
  text: "New value",

  // Numbers column
  numbers: "42",

  // Date column
  date: { date: "2025-12-31", time: "09:00:00" },

  // People column
  people: { personsAndTeams: [{ id: 12345, kind: "person" }] },

  // Checkbox
  checkbox: { checked: "true" },

  // Email
  email: { email: "user@example.com", text: "User" },

  // Link
  link: { url: "https://monday.com", text: "monday.com" },
};

await monday.api(MUTATION, {
  variables: {
    boardId: 1234567890,
    itemId: 9876543210,
    columnValues: JSON.stringify(columnValues),
  },
});`;

type UpdateResult = {
  change_multiple_column_values: {
    id: string;
    name: string;
    column_values: Array<{ id: string; text: string; column: { title: string; type: string } }>;
  };
};

export function UpdateColumn() {
  const { data, isLoading, error, execute } = useApi<UpdateResult>();
  const [boardId, setBoardId] = useState("");
  const [itemId, setItemId] = useState("");
  const [columnValuesStr, setColumnValuesStr] = useState(
    JSON.stringify({ status: { label: "Done" }, text: "Updated by Kitchen Sink" }, null, 2)
  );
  const [jsonError, setJsonError] = useState<string | null>(null);

  const handleUpdate = () => {
    setJsonError(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(columnValuesStr);
    } catch {
      setJsonError("Invalid JSON in column values");
      return;
    }
    execute(MUTATION, {
      boardId,
      itemId,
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
  };

  return (
    <ExampleShell
      title="Update Column Values"
      description="change_multiple_column_values lets you update one or more columns on an item in a single mutation. The JSON shape for each column type is different — see the code tab for the full reference."
      docUrl="https://developer.monday.com/api-reference/reference/columns#change-multiple-column-values"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 480 }}>
        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Board ID</div>
            <input
              type="number"
              placeholder="Board ID"
              value={boardId}
              onChange={(e) => setBoardId(e.target.value)}
              style={{ ...inputStyle, width: 160 }}
            />
          </div>
          <div className="field-group">
            <div className="field-label">Item ID</div>
            <input
              type="number"
              placeholder="Item ID"
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              style={{ ...inputStyle, width: 160 }}
            />
          </div>
        </div>

        <div className="field-group">
          <div className="field-label">Column values (JSON)</div>
          <textarea
            value={columnValuesStr}
            onChange={(e) => setColumnValuesStr(e.target.value)}
            rows={6}
            style={{
              ...inputStyle,
              width: "100%",
              fontFamily: "monospace",
              fontSize: 12,
              resize: "vertical",
            }}
          />
        </div>

        <Button
          onClick={handleUpdate}
          kind="primary"
          size="small"
          loading={isLoading}
          disabled={!boardId || !itemId}
        >
          Update column values
        </Button>

        {jsonError && <div className="error-box">{jsonError}</div>}
        {error && <div className="error-box">{error}</div>}
        {data?.change_multiple_column_values && (
          <>
            <div className="success-box">
              Updated item <strong>{data.change_multiple_column_values.name}</strong>
            </div>
            <div className="result-label">Updated column values</div>
            <div className="result-box">
              {data.change_multiple_column_values.column_values
                .filter((cv) => cv.text)
                .map((cv) => `${cv.column.type.padEnd(20)} ${cv.column.title}: ${cv.text}`)
                .join("\n")}
            </div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
