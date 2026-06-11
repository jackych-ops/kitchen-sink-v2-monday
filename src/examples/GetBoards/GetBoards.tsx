import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";
import type { Board } from "@/types/monday";

const QUERY = `query GetBoards($limit: Int!, $page: Int!) {
  boards(limit: $limit, page: $page, order_by: created_at) {
    id
    name
    description
    board_kind
    state
    permissions
    items_count
    workspace {
      id
      name
    }
    columns {
      id
      title
      type
    }
  }
}`;

const CODE = `const QUERY = \`
  query GetBoards($limit: Int!, $page: Int!) {
    boards(limit: $limit, page: $page, order_by: created_at) {
      id
      name
      description
      board_kind   # "public" | "private" | "share"
      state        # "active" | "archived" | "deleted"
      permissions  # "everyone" | "collaborators" | "owners"
      items_count
      workspace { id name }
      columns { id title type }
    }
  }
\`;

const res = await monday.api(QUERY, {
  variables: { limit: 10, page: 1 },
});
// res.data.boards — array of Board objects`;

export function GetBoards() {
  const { data, isLoading, error, execute } = useApi<{ boards: Board[] }>();
  const [page, setPage] = useState(1);

  const fetch = (p: number) => {
    setPage(p);
    execute(QUERY, { limit: 10, page: p });
  };

  return (
    <ExampleShell
      title="Get Boards"
      description="Query the boards accessible to the current user. Supports pagination, filtering by kind/state, and fetching nested data like columns and workspace details in a single request — thanks to GraphQL."
      docUrl="https://developer.monday.com/api-reference/reference/boards"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field-row">
          <Button onClick={() => fetch(1)} kind="primary" size="small" loading={isLoading}>
            Fetch boards
          </Button>
          {data && (
            <>
              <Button
                onClick={() => fetch(page - 1)}
                kind="tertiary"
                size="small"
                disabled={page === 1}
              >
                ← Prev
              </Button>
              <span style={{ fontSize: 13, color: "var(--secondary-text-color)" }}>
                Page {page}
              </span>
              <Button
                onClick={() => fetch(page + 1)}
                kind="tertiary"
                size="small"
                disabled={(data.boards?.length ?? 0) < 10}
              >
                Next →
              </Button>
            </>
          )}
        </div>

        {error && <div className="error-box">{error}</div>}

        {data?.boards && (
          <>
            <div className="result-label">{data.boards.length} boards returned</div>
            <div className="result-box">{JSON.stringify(data.boards, null, 2)}</div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
