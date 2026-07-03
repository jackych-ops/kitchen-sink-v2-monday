import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";
import { ItemSelect } from "@/components/ItemSelect";

const QUERY = `query GetSubitems($itemId: ID!) {
  items(ids: [$itemId]) {
    id
    name
    subitems {
      id
      name
      state
      created_at
      updated_at
      board { id name }
      group { id title }
      column_values {
        id
        text
        column { title type }
      }
    }
  }
}`;

const CODE = `// Subitems are items nested under a parent item.
// They live on their own hidden board internally,
// but are queried through the parent item.

const res = await monday.api(\`
  query GetSubitems($itemId: ID!) {
    items(ids: [$itemId]) {
      subitems {
        id
        name
        state
        board { id name }   // the subitems board
        column_values {
          id
          text
          column { title type }
        }
      }
    }
  }
\`, { variables: { itemId: 1234567890 } });

// Note: subitems have their own board with its own columns.
// The subitem board ID is different from the parent board ID.`;

type SubitemsResult = {
  items: Array<{
    id: string;
    name: string;
    subitems: Array<{
      id: string;
      name: string;
      state: string;
      created_at: string;
      column_values: Array<{ id: string; text: string | null; column: { title: string; type: string } }>;
    }>;
  }>;
};

export function GetSubitems() {
  const { data, isLoading, error, execute } = useApi<SubitemsResult>();
  const [itemId, setItemId] = useState("");

  return (
    <ExampleShell
      title="Get Subitems"
      description="Subitems live on a hidden board monday creates automatically when you first add subitems to a board. That board has its own columns, separate from the parent. You query subitems through the parent item, but when running mutations you need the subitem board ID, not the parent board ID."
      docUrl="https://developer.monday.com/api-reference/reference/subitems"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="info-callout">
          Subitems have their own board with their own columns. The subitem board ID is different from the parent board ID. You'll need it when running mutations on subitems.
        </div>

        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Parent Item ID</div>
            <ItemSelect value={itemId} onChange={setItemId} />
          </div>
          <Button
            onClick={() => execute(QUERY, { itemId })}
            kind="primary"
            size="small"
            loading={isLoading}
            disabled={!itemId}
          >
            Fetch subitems
          </Button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {data?.items?.[0] && (
          <>
            <div className="result-label">
              {data.items[0].subitems.length} subitems on "{data.items[0].name}"
            </div>
            <div className="result-box">{JSON.stringify(data.items[0].subitems, null, 2)}</div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
