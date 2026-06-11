import { useState } from "react";
import { Button } from "@vibe/core";
import monday from "@/services/monday";
import { ExampleShell } from "@/components/ExampleShell";

const CODE = `import mondaySdk from "monday-sdk-js";
const monday = mondaySdk();

// Show a toast notification inside monday
monday.execute("notice", {
  message: "Hello from your app!",
  type: "success", // "success" | "error" | "info"
  timeout: 3000,
});

// Open an item's card
monday.execute("openItemCard", { itemId: 1234567890 });

// Open a confirmation dialog
const { data } = await monday.execute("confirm", {
  message: "Are you sure?",
  confirmButton: "Yes",
  cancelButton: "Cancel",
  excludeCancelButton: false,
});
if (data.confirm) {
  // user clicked Yes
}

// Open a board settings panel
monday.execute("openAppFeatureModal", {
  urlPath: "/settings",
  urlParams: {},
  width: "900px",
  height: "600px",
});`;

export function SdkActions() {
  const [confirmResult, setConfirmResult] = useState<string | null>(null);
  const [itemId, setItemId] = useState("");

  const showSuccess = () =>
    monday.execute("notice", {
      message: "Hello from Kitchen Sink v2!",
      type: "success",
      timeout: 3000,
    });

  const showError = () =>
    monday.execute("notice", {
      message: "Something went wrong (this is a demo).",
      type: "error",
      timeout: 3000,
    });

  const showInfo = () =>
    monday.execute("notice", {
      message: "Here is some info for you.",
      type: "info",
      timeout: 3000,
    });

  const openConfirm = async () => {
    const res = await monday.execute("confirm", {
      message: "This is a monday.com confirmation dialog. Confirm?",
      confirmButton: "Yes, do it",
      cancelButton: "Nope",
    });
    setConfirmResult(res.data.confirm ? "✓ Confirmed" : "✗ Cancelled");
  };

  const openItemCard = () => {
    if (!itemId) return;
    monday.execute("openItemCard", { itemId: Number(itemId) });
  };

  return (
    <ExampleShell
      title="SDK Actions"
      description="monday.execute() lets your app trigger native monday.com UI — toasts, confirmation dialogs, item cards, and modals. These feel native to the user because they render inside monday's own UI layer, not inside your iframe."
      docUrl="https://developer.monday.com/apps/docs/mondayexecute"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
          <div className="result-label">Toast notifications</div>
          <div className="field-row" style={{ marginBottom: 0 }}>
            <Button onClick={showSuccess} kind="primary" size="small">Success toast</Button>
            <Button onClick={showError} kind="secondary" size="small">Error toast</Button>
            <Button onClick={showInfo} kind="tertiary" size="small">Info toast</Button>
          </div>
        </div>

        <div>
          <div className="result-label">Confirmation dialog</div>
          <div className="field-row" style={{ marginBottom: 0 }}>
            <Button onClick={openConfirm} kind="secondary" size="small">Open confirm dialog</Button>
            {confirmResult && (
              <span style={{ fontSize: 13, color: "var(--secondary-text-color)" }}>
                Result: <strong>{confirmResult}</strong>
              </span>
            )}
          </div>
        </div>

        <div>
          <div className="result-label">Open item card</div>
          <div className="field-row" style={{ marginBottom: 0 }}>
            <input
              type="number"
              placeholder="Item ID"
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              style={{
                padding: "6px 10px",
                border: "1px solid var(--border-color)",
                borderRadius: 4,
                background: "var(--primary-background-color)",
                color: "var(--primary-text-color)",
                fontSize: 13,
                width: 160,
              }}
            />
            <Button onClick={openItemCard} kind="secondary" size="small" disabled={!itemId}>
              Open item card
            </Button>
          </div>
        </div>
      </div>
    </ExampleShell>
  );
}
