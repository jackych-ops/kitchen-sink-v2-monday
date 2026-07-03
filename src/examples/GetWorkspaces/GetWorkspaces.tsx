import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";

const QUERY = `query GetWorkspaces {
  workspaces(limit: 50, order_by: created_at) {
    id
    name
    description
    kind
    state
  }
}`;

const CODE = `const res = await monday.api(\`
  query {
    workspaces(limit: 50, order_by: created_at) {
      id
      name
      description
      kind   # "open" | "closed"
      state  # "active" | "archived" | "deleted"
    }
  }
\`);

// res.data.workspaces: array of workspaces the token can see
// Note: guests and viewers may see fewer workspaces than admins`;

type WorkspacesResult = {
  workspaces: Array<{ id: string; name: string; description: string | null; kind: string; state: string }>;
};

export function GetWorkspaces() {
  const { data, isLoading, error, execute } = useApi<WorkspacesResult>();

  return (
    <ExampleShell
      title="Get Workspaces"
      description="Fetches workspaces the current user can access. Workspaces sit above boards in the hierarchy. Admins see all of them. Guests only see the ones they've been added to."
      docUrl="https://developer.monday.com/api-reference/reference/workspaces"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Button onClick={() => execute(QUERY)} kind="primary" size="small" loading={isLoading}>
          Fetch workspaces
        </Button>

        {error && <div className="error-box">{error}</div>}

        {data?.workspaces && (
          <>
            <div className="result-label">{data.workspaces.length} workspaces</div>
            <div className="result-box">{JSON.stringify(data.workspaces, null, 2)}</div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
