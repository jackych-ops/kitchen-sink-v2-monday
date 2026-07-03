import { useState } from "react";
import { Button } from "@vibe/core";
import monday from "@/services/monday";
import { ExampleShell } from "@/components/ExampleShell";

const CODE = `import mondaySdk from "monday-sdk-js";
const monday = mondaySdk();

// Scopes:
// monday.storage.instance  per app install (shared across all users in that account)
// monday.storage.app       global across all installs (use sparingly)

// Write a value
await monday.storage.instance.setItem("myKey", JSON.stringify({ count: 1 }));

// Read a value
const { data } = await monday.storage.instance.getItem("myKey");
console.log(data.value); // "{"count":1}"

// Delete a value
await monday.storage.instance.deleteItem("myKey");

// Note: values are always strings. Serialize with JSON.stringify, parse with JSON.parse.`;

export function StorageApi() {
  const [key, setKey] = useState("ks-demo-key");
  const [value, setValue] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleGet = async () => {
    try {
      const res = await monday.storage.instance.getItem(key);
      setResult(res.data.value ?? "(empty)");
      setStatus("success");
    } catch (e) {
      setResult(String(e));
      setStatus("error");
    }
  };

  const handleSet = async () => {
    try {
      await monday.storage.instance.setItem(key, value);
      setResult(`Saved "${value}" under key "${key}"`);
      setStatus("success");
    } catch (e) {
      setResult(String(e));
      setStatus("error");
    }
  };

  const handleDelete = async () => {
    try {
      await monday.storage.instance.deleteItem(key);
      setResult(`Deleted key "${key}"`);
      setStatus("success");
    } catch (e) {
      setResult(String(e));
      setStatus("error");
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
      title="Storage API"
      description="monday.storage is a simple key-value store tied to your app install. Good for saving preferences, last-used IDs, small config objects. No database needed. Values are always stored as strings, so serialize with JSON.stringify before writing and parse on read."
      docUrl="https://developer.monday.com/apps/docs/mondaystorage"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field-row">
          <div className="field-group">
            <div className="field-label">Key</div>
            <input
              style={{ ...inputStyle, width: 180 }}
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="storage key"
            />
          </div>
          <div className="field-group">
            <div className="field-label">Value</div>
            <input
              style={{ ...inputStyle, width: 220 }}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="value to set"
            />
          </div>
        </div>

        <div className="field-row">
          <Button onClick={handleGet} kind="secondary" size="small">Get</Button>
          <Button onClick={handleSet} kind="primary" size="small" disabled={!value}>Set</Button>
          <Button onClick={handleDelete} kind="secondary" color="negative" size="small">Delete</Button>
        </div>

        {result !== null && (
          <div className={status === "error" ? "error-box" : "success-box"}>
            {result}
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
