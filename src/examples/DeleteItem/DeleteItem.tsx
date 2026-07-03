import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";
import { ItemSelect } from "@/components/ItemSelect";

const MUTATION = `mutation DeleteItem($itemId: ID!) {
  delete_item(item_id: $itemId) {
    id
    name
    board { id name }
  }
}`;

const ARCHIVE_MUTATION = `mutation ArchiveItem($itemId: ID!) {
  archive_item(item_id: $itemId) {
    id
    name
    state
  }
}`;

const CODE = `// Delete permanently removes the item. Archive hides it but keeps the data.
// Prefer archive over delete unless you're certain.

// Delete
const res = await monday.api(\`
  mutation DeleteItem($itemId: ID!) {
    delete_item(item_id: $itemId) {
      id
      name
    }
  }
\`, { variables: { itemId: 9876543210 } });

// Archive (reversible)
const res = await monday.api(\`
  mutation ArchiveItem($itemId: ID!) {
    archive_item(item_id: $itemId) {
      id
      name
      state  // "archived"
    }
  }
\`, { variables: { itemId: 9876543210 } });`;

type DeleteResult = { delete_item: { id: string; name: string; board: { id: string; name: string } } };
type ArchiveResult = { archive_item: { id: string; name: string; state: string } };

export function DeleteItem() {
  const deleteApi = useApi<DeleteResult>();
  const archiveApi = useApi<ArchiveResult>();
  const [itemId, setItemId] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleDelete = async () => {
    if (!confirmed) {
      setConfirmed(true);
      return;
    }
    setConfirmed(false);
    deleteApi.execute(MUTATION, { itemId });
  };

  return (
    <ExampleShell
      title="Delete & Archive Item"
      description="Delete is permanent and there's no undo via the API. Archive hides the item but keeps the data intact and it can be restored later. Unless you specifically need to destroy the record, archive is the safer choice."
      docUrl="https://developer.monday.com/api-reference/reference/items#delete-an-item"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="info-callout">
          <strong>Delete is permanent.</strong> No undo via the API. Archive is reversible. Use archive unless you have a specific reason to destroy the record.
        </div>

        <div className="field-group" style={{ maxWidth: 300 }}>
          <div className="field-label">Item ID</div>
          <ItemSelect value={itemId} onChange={(id) => { setItemId(id); setConfirmed(false); }} />
        </div>

        <div className="field-row">
          <Button
            onClick={() => archiveApi.execute(ARCHIVE_MUTATION, { itemId })}
            kind="secondary"
            size="small"
            loading={archiveApi.isLoading}
            disabled={!itemId}
          >
            Archive item
          </Button>

          <Button
            onClick={handleDelete}
            kind="secondary"
            color="negative"
            size="small"
            loading={deleteApi.isLoading}
            disabled={!itemId}
          >
            {confirmed ? "Click again to confirm delete" : "Delete item"}
          </Button>
        </div>

        {archiveApi.error && <div className="error-box">{archiveApi.error}</div>}
        {deleteApi.error && <div className="error-box">{deleteApi.error}</div>}

        {archiveApi.data?.archive_item && (
          <div className="success-box">
            Archived <strong>{archiveApi.data.archive_item.name}</strong>, state: {archiveApi.data.archive_item.state}
          </div>
        )}
        {deleteApi.data?.delete_item && (
          <div className="success-box">
            Deleted <strong>{deleteApi.data.delete_item.name}</strong> from board "{deleteApi.data.delete_item.board.name}"
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
