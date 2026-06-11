import { useState } from "react";
import { Button } from "@vibe/core";
import { useApi } from "@/hooks/useApi";
import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";

const CREATE_MUTATION = `mutation CreateWebhook(
  $boardId: ID!
  $url: String!
  $event: WebhookEventType!
  $config: JSON
) {
  create_webhook(
    board_id: $boardId
    url: $url
    event: $event
    config: $config
  ) {
    id
    board_id
    event
    config
  }
}`;

const DELETE_MUTATION = `mutation DeleteWebhook($id: ID!) {
  delete_webhook(id: $id) {
    id
    board_id
  }
}`;

const LIST_QUERY = `query ListWebhooks($boardId: ID!) {
  webhooks(board_id: $boardId) {
    id
    event
    config
  }
}`;

const CODE = `// Webhooks fire a POST to your URL when events happen on a board.
// Each webhook is scoped to one board + one event type.
// monday.com signs each request with a "Authorization" header
// containing a shared secret — always verify it.

// 1. Create a webhook
const res = await monday.api(\`
  mutation {
    create_webhook(
      board_id: 1234567890
      url: "https://hook.eu2.make.com/your-scenario-id"
      event: change_column_value
      config: "{\\"columnId\\":\\"status\\"}"  # optional filter
    ) {
      id
      event
    }
  }
\`);

// 2. What monday sends to your URL:
// POST https://hook.eu2.make.com/your-scenario-id
// Headers: { "Authorization": "your-signing-secret" }
// Body:
{
  "event": {
    "userId": 12345,
    "originalTriggerUuid": null,
    "boardId": 1234567890,
    "pulseId": 9876543210,      // the item ID
    "pulseName": "My item",
    "columnId": "status",
    "columnType": "color",
    "columnTitle": "Status",
    "value": { "label": { "index": 1, "text": "Done", "style": {} } },
    "previousValue": { "label": { "index": 0, "text": "In Progress" } },
    "changedAt": 1699990000.123,
    "type": "update_column_value",
    "app": "monday",
    "triggerTime": "2024-11-14T17:46:40.000Z",
    "subscriptionId": 77777,
    "triggerUuid": "abc123"
  }
}

// 3. Verify the signature
import crypto from "crypto";
const isValid = req.headers.authorization === process.env.MONDAY_SIGNING_SECRET;

// 4. Challenge handshake (monday.com validates your endpoint on create)
// If monday sends { "challenge": "abc" }, respond with { "challenge": "abc" }`;

const WEBHOOK_EVENTS = [
  { event: "change_column_value", description: "A column value is edited on any item" },
  { event: "create_item", description: "A new item is created on the board" },
  { event: "delete_item", description: "An item is deleted" },
  { event: "create_update", description: "An update (comment) is posted on an item" },
  { event: "change_subitem_column_value", description: "A subitem column value changes" },
  { event: "create_subitem", description: "A new subitem is created" },
  { event: "move_item_to_board", description: "An item is moved to a different board" },
  { event: "item_archived", description: "An item is archived" },
  { event: "item_restored", description: "An archived item is restored" },
  { event: "create_column", description: "A new column is added to the board" },
  { event: "change_status_column_value", description: "Specifically a status column changes (use for automation-style triggers)" },
];

type WebhookResult = {
  create_webhook: { id: string; board_id: string; event: string; config: string | null };
};
type DeleteResult = { delete_webhook: { id: string } };
type ListResult = { webhooks: Array<{ id: string; event: string; config: string | null }> };

export function Webhooks() {
  const { context } = useMondayContext();
  const createApi = useApi<WebhookResult>();
  const deleteApi = useApi<DeleteResult>();
  const listApi = useApi<ListResult>();

  const [boardId, setBoardId] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [event, setEvent] = useState("change_column_value");
  const [columnId, setColumnId] = useState("");
  const [deleteId, setDeleteId] = useState("");

  const effectiveBoardId = boardId || String(context.boardId ?? "");

  const handleCreate = () => {
    const config = columnId
      ? JSON.stringify({ columnId })
      : undefined;
    createApi.execute(CREATE_MUTATION, {
      boardId: effectiveBoardId,
      url: webhookUrl,
      event,
      config,
    });
  };

  const handleDelete = () => {
    deleteApi.execute(DELETE_MUTATION, { id: deleteId });
  };

  const handleList = () => {
    listApi.execute(LIST_QUERY, { boardId: effectiveBoardId });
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
      title="Webhook Setup"
      description="Webhooks let monday.com push events to an external URL the moment something happens on a board — no polling needed. Here you can create, list, and delete webhooks. Use Make (make.com) as your webhook receiver to inspect payloads instantly with no server setup."
      docUrl="https://developer.monday.com/api-reference/reference/webhooks"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>

        {/* How it works */}
        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>How webhooks work</div>
          <div className="info-callout" style={{ marginBottom: 0 }}>
            <strong>monday.com → your URL.</strong> When a subscribed event fires, monday POSTs a JSON payload to your endpoint. The request includes an <code>Authorization</code> header with a signing secret — verify it to confirm the request is genuine.
            <br /><br />
            <strong>Using Make:</strong> Create a "Custom webhook" trigger in Make, copy the generated URL, and paste it below. Make will show you the live payload the moment monday sends it.
            <br /><br />
            <strong>Challenge handshake:</strong> When you create a webhook, monday sends a <code>{"{ challenge: 'abc' }"}</code> request to your URL. Your server must respond with <code>{"{ challenge: 'abc' }"}</code>. Make handles this automatically.
          </div>
        </div>

        {/* Create webhook */}
        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>Create webhook</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 520 }}>
            <div className="field-row">
              <div className="field-group">
                <div className="field-label">Board ID</div>
                <input
                  type="number"
                  placeholder={effectiveBoardId || "auto from context"}
                  value={boardId}
                  onChange={(e) => setBoardId(e.target.value)}
                  style={{ ...inputStyle, width: 160 }}
                />
              </div>
            </div>

            <div className="field-group">
              <div className="field-label">Webhook URL (e.g. your Make scenario URL)</div>
              <input
                type="url"
                placeholder="https://hook.eu2.make.com/..."
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                style={{ ...inputStyle, width: "100%" }}
              />
            </div>

            <div className="field-row">
              <div className="field-group">
                <div className="field-label">Event type</div>
                <select
                  value={event}
                  onChange={(e) => setEvent(e.target.value)}
                  style={{ ...inputStyle, width: 240 }}
                >
                  {WEBHOOK_EVENTS.map((e) => (
                    <option key={e.event} value={e.event}>{e.event}</option>
                  ))}
                </select>
              </div>
              {event === "change_column_value" && (
                <div className="field-group">
                  <div className="field-label">Column ID (optional filter)</div>
                  <input
                    placeholder="e.g. status"
                    value={columnId}
                    onChange={(e) => setColumnId(e.target.value)}
                    style={{ ...inputStyle, width: 140 }}
                  />
                </div>
              )}
            </div>

            <Button
              onClick={handleCreate}
              kind="primary"
              size="small"
              loading={createApi.isLoading}
              disabled={!effectiveBoardId || !webhookUrl}
            >
              Create webhook
            </Button>

            {createApi.error && <div className="error-box">{createApi.error}</div>}
            {createApi.data?.create_webhook && (
              <div className="success-box">
                Webhook created — ID: <strong>{createApi.data.create_webhook.id}</strong>, event: <strong>{createApi.data.create_webhook.event}</strong>
              </div>
            )}
          </div>
        </div>

        {/* List webhooks */}
        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>List webhooks on a board</div>
          <div className="field-row">
            <Button onClick={handleList} kind="secondary" size="small" loading={listApi.isLoading} disabled={!effectiveBoardId}>
              List webhooks
            </Button>
          </div>
          {listApi.error && <div className="error-box">{listApi.error}</div>}
          {listApi.data?.webhooks && (
            <div className="result-box" style={{ marginTop: 8 }}>
              {listApi.data.webhooks.length === 0
                ? "(no webhooks on this board)"
                : JSON.stringify(listApi.data.webhooks, null, 2)}
            </div>
          )}
        </div>

        {/* Delete webhook */}
        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>Delete webhook</div>
          <div className="field-row">
            <input
              type="number"
              placeholder="Webhook ID"
              value={deleteId}
              onChange={(e) => setDeleteId(e.target.value)}
              style={{ ...inputStyle, width: 160 }}
            />
            <Button
              onClick={handleDelete}
              kind="secondary" color="negative"
              size="small"
              loading={deleteApi.isLoading}
              disabled={!deleteId}
            >
              Delete webhook
            </Button>
          </div>
          {deleteApi.error && <div className="error-box">{deleteApi.error}</div>}
          {deleteApi.data?.delete_webhook && (
            <div className="success-box">Deleted webhook {deleteApi.data.delete_webhook.id}</div>
          )}
        </div>

        {/* Event type reference */}
        <div>
          <div className="result-label" style={{ marginBottom: 10 }}>Available event types</div>
          <div className="webhook-event-grid">
            {WEBHOOK_EVENTS.map((e) => (
              <div key={e.event} className="webhook-event-chip" title={e.description}>
                {e.event}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ExampleShell>
  );
}
