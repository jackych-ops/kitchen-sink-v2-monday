import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";
import { ItemSelect } from "@/components/ItemSelect";

const QUERY = `query GetUpdates($itemId: ID!, $limit: Int!) {
  items(ids: [$itemId]) {
    id
    name
    updates(limit: $limit) {
      id
      body
      text_body
      created_at
      updated_at
      creator {
        id
        name
        photo_thumb_small
      }
      replies {
        id
        body
        created_at
        creator { id name }
      }
      assets {
        id
        name
        url
      }
    }
  }
}`;

const CODE = `// Updates are the comment thread on an item.
// Each update can have replies and file attachments.

const res = await monday.api(\`
  query GetUpdates($itemId: ID!, $limit: Int!) {
    items(ids: [$itemId]) {
      updates(limit: $limit) {
        id
        body       # HTML content
        text_body  # plain text version
        created_at
        creator { id name photo_thumb_small }
        replies {
          id
          body
          creator { id name }
        }
        assets {
          id
          name
          url    # direct download URL
        }
      }
    }
  }
\`, { variables: { itemId: 1234567890, limit: 25 } });`;

type UpdatesResult = {
  items: Array<{
    id: string;
    name: string;
    updates: Array<{
      id: string;
      body: string;
      text_body: string;
      created_at: string;
      creator: { id: string; name: string; photo_thumb_small: string };
      replies: Array<{ id: string; body: string; creator: { id: string; name: string } }>;
    }>;
  }>;
};

export function GetUpdates() {
  const { data, isLoading, error, execute } = useApi<UpdatesResult>();
  const [itemId, setItemId] = useState("");

  return (
    <ExampleShell
      title="Get Updates"
      description="Updates are everything posted in an item's Updates tab. Each update can have threaded replies and file attachments. The body field returns HTML. If you just need readable text, use text_body instead."
      docUrl="https://developer.monday.com/api-reference/reference/updates"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Item ID</div>
            <ItemSelect value={itemId} onChange={setItemId} />
          </div>
          <Button
            onClick={() => execute(QUERY, { itemId, limit: 25 })}
            kind="primary"
            size="small"
            loading={isLoading}
            disabled={!itemId}
          >
            Fetch updates
          </Button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {data?.items?.[0] && (
          <>
            <div className="result-label">
              {data.items[0].updates.length} updates on "{data.items[0].name}"
            </div>
            <div className="result-box">{JSON.stringify(data.items[0].updates, null, 2)}</div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
