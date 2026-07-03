import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";
import type { Item } from "@/types/monday";

const QUERY = `query GetItems($boardId: ID!, $limit: Int!, $cursor: String) {
  boards(ids: [$boardId]) {
    items_page(limit: $limit, cursor: $cursor) {
      cursor
      items {
        id
        name
        state
        created_at
        updated_at
        group { id title color }
        creator { id name }
      }
    }
  }
}`;

const CODE = `// items_page uses cursor-based pagination, not offset.
// Save the cursor from each response and pass it to the next call.

const QUERY = \`
  query GetItems($boardId: ID!, $limit: Int!, $cursor: String) {
    boards(ids: [$boardId]) {
      items_page(limit: $limit, cursor: $cursor) {
        cursor   # pass this back in the next call for the next page
        items {
          id
          name
          state
          created_at
          updated_at
          group { id title color }
          creator { id name }
        }
      }
    }
  }
\`;

// First page (no cursor)
const res = await monday.api(QUERY, {
  variables: { boardId: 1234567890, limit: 25, cursor: null },
});
const { cursor, items } = res.data.boards[0].items_page;

// Next page (pass cursor)
const nextRes = await monday.api(QUERY, {
  variables: { boardId: 1234567890, limit: 25, cursor },
});`;

type PageResult = {
  boards: Array<{
    items_page: { cursor: string | null; items: Item[] };
  }>;
};

export function GetItems() {
  const { context } = useMondayContext();
  const { isLoading, error, execute } = useApi<PageResult>();
  const [cursor, setCursor] = useState<string | null>(null);
  const [boardIdInput, setBoardIdInput] = useState("");
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [hasMore, setHasMore] = useState(false);

  const boardId = boardIdInput || String(context.boardId ?? "");

  const fetchPage = async (useCursor: string | null) => {
    if (!boardId) return;
    const result = await execute(QUERY, { boardId, limit: 25, cursor: useCursor });
    if (!result) return;
    const page = result.boards[0]?.items_page;
    if (!page) return;
    const newItems = useCursor ? [...allItems, ...page.items] : page.items;
    setAllItems(newItems);
    setCursor(page.cursor);
    setHasMore(!!page.cursor);
  };

  return (
    <ExampleShell
      title="Get Items"
      description="items_page uses cursor-based pagination. Each response includes a cursor you pass into the next call to get the next batch. Unlike offset pagination, cursors stay stable if items are added or deleted while you're paginating, so you won't get skipped or duplicated results."
      docUrl="https://developer.monday.com/api-reference/reference/items-page"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Board ID</div>
            <input
              type="number"
              placeholder={boardId || "auto from context"}
              value={boardIdInput}
              onChange={(e) => {
                setBoardIdInput(e.target.value);
                setAllItems([]);
                setCursor(null);
              }}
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
          <Button
            onClick={() => { setAllItems([]); fetchPage(null); }}
            kind="primary"
            size="small"
            loading={isLoading}
            disabled={!boardId}
          >
            Fetch items
          </Button>
          {hasMore && (
            <Button onClick={() => fetchPage(cursor)} kind="secondary" size="small" loading={isLoading}>
              Load more
            </Button>
          )}
        </div>

        {error && <div className="error-box">{error}</div>}

        {allItems.length > 0 && (
          <>
            <div className="result-label">
              {allItems.length} items loaded{hasMore ? ", more available" : " (end of results)"}
            </div>
            <div className="result-box">{JSON.stringify(allItems, null, 2)}</div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
