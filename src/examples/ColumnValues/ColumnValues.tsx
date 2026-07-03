import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";
import type { Item } from "@/types/monday";

const QUERY = `query GetColumnValues($boardId: ID!) {
  boards(ids: [$boardId]) {
    columns { id title type }
    items_page(limit: 5) {
      items {
        id
        name
        column_values {
          id
          text
          value
          column { title type }
          ... on MirrorValue { display_value }
          ... on BoardRelationValue { display_value }
          ... on FormulaValue { display_value }
          ... on StatusValue { label index }
          ... on PeopleValue { persons_and_teams { id kind } }
          ... on DateValue { date time }
          ... on NumbersValue { number }
          ... on CheckboxValue { checked }
        }
      }
    }
  }
}`;

const CODE = `// column_values supports inline fragments to get typed fields
// for specific column types. No manual JSON parsing needed.

const QUERY = \`
  query ($boardId: ID!) {
    boards(ids: [$boardId]) {
      columns { id title type }
      items_page(limit: 5) {
        items {
          id
          name
          column_values {
            id
            text    # human-readable string for any type
            value   # raw JSON string, parse it yourself
            column { title type }

            # Typed fragments give you structured fields:
            ... on StatusValue { label index }
            ... on DateValue    { date time }
            ... on PeopleValue  { persons_and_teams { id kind } }
            ... on NumbersValue { number }
            ... on CheckboxValue { checked }
            ... on MirrorValue  { display_value }
            ... on FormulaValue { display_value }
          }
        }
      }
    }
  }
\`;`;

type BoardResult = {
  boards: Array<{
    columns: Array<{ id: string; title: string; type: string }>;
    items_page: { items: Item[] };
  }>;
};

export function ColumnValues() {
  const { context } = useMondayContext();
  const { data, isLoading, error, execute } = useApi<BoardResult>();
  const [boardIdInput, setBoardIdInput] = useState("");

  const boardId = boardIdInput || String(context.boardId ?? "");

  const fetch = () => execute(QUERY, { boardId });

  return (
    <ExampleShell
      title="Column Values"
      description="Every column type returns its value differently. The text field always gives you a readable string safe to display. The value field is raw JSON you'd need to parse yourself. If you want structured data without parsing, use inline fragments like ...on StatusValue to get the typed fields directly."
      docUrl="https://developer.monday.com/api-reference/reference/column-values-v2"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="info-callout">
          The <strong>text</strong> field always returns a readable string, regardless of column type. Use <strong>value</strong> or typed fragments only when you need to work with the actual data structure.
        </div>

        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Board ID</div>
            <input
              type="number"
              placeholder={boardId || "auto from context"}
              value={boardIdInput}
              onChange={(e) => setBoardIdInput(e.target.value)}
              style={{
                padding: "6px 10px",
                border: "1px solid var(--border-color)",
                borderRadius: 4,
                background: "var(--primary-background-color)",
                color: "var(--primary-text-color)",
                fontSize: 13,
                width: 180,
              }}
            />
          </div>
          <Button onClick={fetch} kind="primary" size="small" loading={isLoading} disabled={!boardId}>
            Fetch column values
          </Button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {data?.boards?.[0] && (
          <>
            <div className="result-label">
              Column schema ({data.boards[0].columns.length} columns)
            </div>
            <div className="result-box">
              {data.boards[0].columns.map((c) => `${c.type.padEnd(25)} ${c.title}`).join("\n")}
            </div>
            <div className="result-label">First 5 items with column values</div>
            <div className="result-box">
              {JSON.stringify(data.boards[0].items_page.items, null, 2)}
            </div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
