import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { ExampleShell } from "@/components/ExampleShell";
import { ItemSelect } from "@/components/ItemSelect";

const CREATE_MUTATION = `mutation CreateSubitem($parentItemId: ID!, $name: String!, $columnValues: JSON) {
  create_subitem(
    parent_item_id: $parentItemId
    item_name: $name
    column_values: $columnValues
    create_labels_if_missing: true
  ) {
    id
    name
    board { id }
  }
}`;

const UPDATE_MUTATION = `mutation UpdateSubitem($boardId: ID!, $itemId: ID!, $columnValues: JSON!) {
  change_multiple_column_values(
    board_id: $boardId
    item_id: $itemId
    column_values: $columnValues
    create_labels_if_missing: true
  ) {
    id
    name
  }
}`;

const DELETE_MUTATION = `mutation DeleteSubitem($itemId: ID!) {
  delete_item(item_id: $itemId) {
    id
    name
  }
}`;

const CODE = `// Create a subitem
const res = await monday.api(\`
  mutation {
    create_subitem(
      parent_item_id: 9876543210
      item_name: "New subitem"
      create_labels_if_missing: true
    ) {
      id
      name
      board { id }  // <-- you need this board ID for update mutations
    }
  }
\`);

// Update a subitem's column values
// IMPORTANT: use the SUBITEM's board_id, not the parent board_id
await monday.api(\`
  mutation {
    change_multiple_column_values(
      board_id: \${subitemBoardId}  // from create_subitem result
      item_id: \${subitemId}
      column_values: "{\\"status\\":{\\"label\\":\\"Done\\"}}"
    ) { id name }
  }
\`);

// Delete a subitem (same as deleting any item)
await monday.api(\`
  mutation { delete_item(item_id: \${subitemId}) { id } }
\`);`;

type CreateResult = { create_subitem: { id: string; name: string; board: { id: string } } };
type UpdateResult = { change_multiple_column_values: { id: string; name: string } };
type DeleteResult = { delete_item: { id: string; name: string } };

export function ManageSubitems() {
  const createApi = useApi<CreateResult>();
  const updateApi = useApi<UpdateResult>();
  const deleteApi = useApi<DeleteResult>();

  const [parentItemId, setParentItemId] = useState("");
  const [subitemName, setSubitemName] = useState("New subitem");
  const [subitemId, setSubitemId] = useState("");
  const [subitemBoardId, setSubitemBoardId] = useState("");
  const [columnValues, setColumnValues] = useState(JSON.stringify({ status: { label: "In Progress" } }, null, 2));

  const handleCreate = async () => {
    const res = await createApi.execute(CREATE_MUTATION, {
      parentItemId,
      name: subitemName,
    });
    if (res?.create_subitem) {
      setSubitemId(res.create_subitem.id);
      setSubitemBoardId(res.create_subitem.board.id);
    }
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
      title="Manage Subitems"
      description="Creating subitems is straightforward. The gotcha is updates. When you change a subitem's column values, you need the subitem board ID, not the parent board ID. The create_subitem mutation returns it in the response, so save it."
      docUrl="https://developer.monday.com/api-reference/reference/subitems"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>Create subitem</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 420 }}>
            <div className="field-row">
              <div className="field-group">
                <div className="field-label">Parent Item ID</div>
                <ItemSelect value={parentItemId} onChange={setParentItemId} placeholder="Parent item ID" />
              </div>
              <div className="field-group">
                <div className="field-label">Subitem name</div>
                <input value={subitemName} onChange={(e) => setSubitemName(e.target.value)} style={{ ...inputStyle, width: 180 }} />
              </div>
            </div>
            <Button onClick={handleCreate} kind="primary" size="small" loading={createApi.isLoading} disabled={!parentItemId}>
              Create subitem
            </Button>
            {createApi.data?.create_subitem && (
              <div className="success-box">
                Created subitem ID: <strong>{createApi.data.create_subitem.id}</strong> on subitem board: <strong>{createApi.data.create_subitem.board.id}</strong>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>Update subitem columns</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 420 }}>
            <div className="field-row">
              <div className="field-group">
                <div className="field-label">Subitem Board ID</div>
                <input type="number" placeholder="From create result" value={subitemBoardId} onChange={(e) => setSubitemBoardId(e.target.value)} style={{ ...inputStyle, width: 160 }} />
              </div>
              <div className="field-group">
                <div className="field-label">Subitem ID</div>
                <input type="number" placeholder="Subitem ID" value={subitemId} onChange={(e) => setSubitemId(e.target.value)} style={{ ...inputStyle, width: 160 }} />
              </div>
            </div>
            <div className="field-group">
              <div className="field-label">Column values (JSON)</div>
              <textarea value={columnValues} onChange={(e) => setColumnValues(e.target.value)} rows={3} style={{ ...inputStyle, width: "100%", fontFamily: "monospace", fontSize: 12, resize: "vertical" }} />
            </div>
            <Button
              onClick={() => updateApi.execute(UPDATE_MUTATION, { boardId: subitemBoardId, itemId: subitemId, columnValues: JSON.stringify(JSON.parse(columnValues)) })}
              kind="secondary" size="small" loading={updateApi.isLoading} disabled={!subitemBoardId || !subitemId}
            >
              Update columns
            </Button>
          </div>
        </div>

        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>Delete subitem</div>
          <div className="field-row">
            <input type="number" placeholder="Subitem ID" value={subitemId} onChange={(e) => setSubitemId(e.target.value)} style={{ ...inputStyle, width: 160 }} />
            <Button onClick={() => deleteApi.execute(DELETE_MUTATION, { itemId: subitemId })} kind="secondary" color="negative" size="small" loading={deleteApi.isLoading} disabled={!subitemId}>
              Delete subitem
            </Button>
          </div>
        </div>

        {updateApi.error && <div className="error-box">{updateApi.error}</div>}
        {deleteApi.error && <div className="error-box">{deleteApi.error}</div>}
        {deleteApi.data?.delete_item && <div className="success-box">Deleted subitem {deleteApi.data.delete_item.id}</div>}
      </div>
    </ExampleShell>
  );
}
