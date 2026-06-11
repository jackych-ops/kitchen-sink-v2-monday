import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";

const MUTATION = `mutation CreateUpdate($itemId: ID!, $body: String!) {
  create_update(item_id: $itemId, body: $body) {
    id
    body
    created_at
    creator {
      id
      name
      photo_thumb_small
    }
  }
}`;

const CODE = `// Updates are the "comments" on an item.
// body supports basic HTML: <b>, <i>, <a href="">, <ul>, <li>

const MUTATION = \`
  mutation CreateUpdate($itemId: ID!, $body: String!) {
    create_update(item_id: $itemId, body: $body) {
      id
      body
      created_at
      creator { id name photo_thumb_small }
    }
  }
\`;

await monday.api(MUTATION, {
  variables: {
    itemId: 9876543210,
    body: "Hello from my app! <b>Bold text</b> is supported.",
  },
});

// You can also reply to an existing update:
// create_update(item_id: $itemId, parent_id: $updateId, body: $body)`;

type CreateUpdateResult = {
  create_update: {
    id: string;
    body: string;
    created_at: string;
    creator: { id: string; name: string };
  };
};

export function CreateUpdate() {
  const { data, isLoading, error, execute } = useApi<CreateUpdateResult>();
  const [itemId, setItemId] = useState("");
  const [body, setBody] = useState("Hello from Kitchen Sink v2! 👋");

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
      title="Create Update"
      description="Updates are the comment thread on an item. Post text, basic HTML, or reply to an existing update by passing parent_id. The creator will be the user whose OAuth token the app is using."
      docUrl="https://developer.monday.com/api-reference/reference/updates#create-an-update"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 480 }}>
        <div className="field-group">
          <div className="field-label">Item ID</div>
          <input
            type="number"
            placeholder="Item ID"
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            style={{ ...inputStyle, width: 200 }}
          />
        </div>

        <div className="field-group">
          <div className="field-label">Message (HTML supported)</div>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            style={{ ...inputStyle, width: "100%", resize: "vertical" }}
          />
        </div>

        <Button
          onClick={() => execute(MUTATION, { itemId, body })}
          kind="primary"
          size="small"
          loading={isLoading}
          disabled={!itemId || !body}
        >
          Post update
        </Button>

        {error && <div className="error-box">{error}</div>}
        {data?.create_update && (
          <div className="success-box">
            Update posted by <strong>{data.create_update.creator?.name}</strong> (ID: {data.create_update.id})
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
