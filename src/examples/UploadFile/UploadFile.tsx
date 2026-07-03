import { useState } from "react";
import { Button } from "@vibe/core";
import monday from "@/services/monday";
import { useApi } from "@/hooks/useApi";
import { useMondayContext } from "@/hooks/useMondayContext";
import { ItemSelect } from "@/components/ItemSelect";
import { ExampleShell } from "@/components/ExampleShell";

const API_MUTATION = `mutation AddFileToColumn($itemId: ID!, $columnId: String!, $file: File!) {
  add_file_to_column(item_id: $itemId, column_id: $columnId, file: $file) {
    id
    name
    url
    file_size
  }
}`;

const CODE = `// Method 1: SDK trigger. Opens monday's native file picker.
// The user selects a file, monday uploads it automatically.
// You get back the asset IDs.

monday.execute("triggerFilesUpload", {
  boardId: 1234567890,
  itemId: 9876543210,
  columnId: "files",    // must be a Files column
}).then((res) => {
  // res.data.assetIds: array of uploaded asset IDs
  console.log(res.data.assetIds);
});

// Method 2: API upload. Send the file yourself via multipart form.
// Use this when you already have the file contents (e.g. from drag/drop).
// This is a multipart POST to a different endpoint from standard GraphQL.

const formData = new FormData();
formData.append("query", \`
  mutation ($file: File!) {
    add_file_to_column(
      item_id: 9876543210
      column_id: "files"
      file: $file
    ) { id name url }
  }
\`);
formData.append("variables[file]", fileBlob, "filename.pdf");

const res = await fetch("https://api.monday.com/v2/file", {
  method: "POST",
  headers: { Authorization: token },
  body: formData,
});`;

type UploadResult = { add_file_to_column: { id: string; name: string; url: string; file_size: number } };

export function UploadFile() {
  const { context } = useMondayContext();
  const { data, isLoading, error, execute } = useApi<UploadResult>();
  const [sdkResult, setSdkResult] = useState<string | null>(null);
  const [itemId, setItemId] = useState("");
  const [columnId, setColumnId] = useState("files");
  const [file, setFile] = useState<File | null>(null);

  const boardId = context.boardId;

  const handleSdkUpload = async () => {
    if (!boardId || !itemId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res: any = await monday.execute("triggerFilesUpload", {
      boardId: Number(boardId),
      itemId: Number(itemId),
      columnId,
    });
    setSdkResult(JSON.stringify(res.data, null, 2));
  };

  const handleApiUpload = async () => {
    if (!file || !itemId) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const token = (monday as any).oauth?.().access_token;
    const formData = new FormData();
    formData.append(
      "query",
      `mutation ($file: File!) {
        add_file_to_column(item_id: ${itemId}, column_id: "${columnId}", file: $file) {
          id name url file_size
        }
      }`
    );
    formData.append("variables[file]", file, file.name);

    try {
      const res = await fetch("https://api.monday.com/v2/file", {
        method: "POST",
        headers: token ? { Authorization: token } : {},
        body: formData,
      });
      const json = await res.json();
      execute(API_MUTATION, {});
      setSdkResult(JSON.stringify(json, null, 2));
    } catch (e) {
      setSdkResult(String(e));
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
      title="Upload File"
      description="Two ways to upload files. The SDK method opens monday's native file picker and handles the upload for you. Easiest for end users. The API method lets you upload programmatically via a multipart POST to a separate file endpoint, not the standard GraphQL URL."
      docUrl="https://developer.monday.com/api-reference/reference/assets#add-a-file-to-a-column"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Item ID</div>
            <ItemSelect value={itemId} onChange={setItemId} />
          </div>
          <div className="field-group">
            <div className="field-label">Column ID</div>
            <input placeholder="files" value={columnId} onChange={(e) => setColumnId(e.target.value)} style={{ ...inputStyle, width: 120 }} />
          </div>
        </div>

        <div>
          <div className="result-label" style={{ marginBottom: 8 }}>Method 1: SDK file picker</div>
          <p style={{ fontSize: 13, color: "var(--secondary-text-color)", margin: "0 0 10px" }}>
            Opens monday's native file picker. The user selects a file, monday handles the upload. Returns asset IDs.
          </p>
          <Button onClick={handleSdkUpload} kind="primary" size="small" disabled={!itemId}>
            Open file picker (SDK)
          </Button>
        </div>

        <div>
          <div className="result-label" style={{ marginBottom: 8 }}>Method 2: API multipart upload</div>
          <p style={{ fontSize: 13, color: "var(--secondary-text-color)", margin: "0 0 10px" }}>
            Upload a file directly via the API. Note: the API file endpoint is <code>api.monday.com/v2/file</code>, not the standard GraphQL endpoint.
          </p>
          <div className="field-row">
            <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} style={{ fontSize: 13 }} />
            <Button onClick={handleApiUpload} kind="secondary" size="small" disabled={!file || !itemId} loading={isLoading}>
              Upload via API
            </Button>
          </div>
        </div>

        {error && <div className="error-box">{error}</div>}
        {sdkResult && (
          <>
            <div className="result-label">Result</div>
            <div className="result-box">{sdkResult}</div>
          </>
        )}
        {data?.add_file_to_column && (
          <div className="success-box">
            Uploaded: <strong>{data.add_file_to_column.name}</strong> ({Math.round(data.add_file_to_column.file_size / 1024)}KB)
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
