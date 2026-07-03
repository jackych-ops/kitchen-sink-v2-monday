import { useNavigate } from "react-router-dom";

type ConceptCardProps = {
  title: string;
  subtitle: string;
  direction: string;
  color: string;
  description: string;
  whenToUse: string[];
  notFor: string[];
  examples: string[];
  route: string;
};

function ConceptCard({ title, subtitle, direction, color, description, whenToUse, notFor, examples, route }: ConceptCardProps) {
  const navigate = useNavigate();
  return (
    <div style={{
      border: `1px solid ${color}40`,
      borderTop: `3px solid ${color}`,
      borderRadius: 8,
      padding: 24,
      background: "var(--primary-background-color)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <span style={{
          background: `${color}20`,
          color,
          padding: "3px 10px",
          borderRadius: 20,
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          fontFamily: "monospace",
        }}>
          {direction}
        </span>
      </div>
      <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 700 }}>{title}</h2>
      <p style={{ margin: "0 0 16px", fontSize: 13, color, fontWeight: 600 }}>{subtitle}</p>
      <p style={{ margin: "0 0 20px", fontSize: 13.5, color: "var(--secondary-text-color)", lineHeight: 1.7 }}>
        {description}
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--secondary-text-color)", marginBottom: 8 }}>
            Use it for
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 5 }}>
            {whenToUse.map((item) => (
              <li key={item} style={{ fontSize: 13, display: "flex", gap: 6, alignItems: "flex-start" }}>
                <span style={{ color: "var(--positive-color)", marginTop: 1, flexShrink: 0 }}>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--secondary-text-color)", marginBottom: 8 }}>
            Not for
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 5 }}>
            {notFor.map((item) => (
              <li key={item} style={{ fontSize: 13, display: "flex", gap: 6, alignItems: "flex-start" }}>
                <span style={{ color: "var(--negative-color)", marginTop: 1, flexShrink: 0 }}>✗</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--secondary-text-color)", marginBottom: 8 }}>
          Examples in this app
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {examples.map((ex) => (
            <button
              key={ex}
              onClick={() => navigate(route)}
              style={{
                padding: "4px 10px",
                background: `${color}15`,
                border: `1px solid ${color}40`,
                borderRadius: 4,
                fontSize: 12,
                color,
                cursor: "pointer",
                fontFamily: "monospace",
              }}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Concepts() {
  return (
    <div style={{ maxWidth: 860 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 12px" }}>
          How monday.com app development works
        </h1>
        <p style={{ fontSize: 15, color: "var(--secondary-text-color)", margin: 0, lineHeight: 1.7, maxWidth: 680 }}>
          Your app talks to monday.com in three completely different ways. They're easy to confuse at first because they all feel like "connecting to monday". But they do different things, work in different places, and break in different ways. Worth understanding before you write any code.
        </p>
      </div>

      {/* Flow diagram */}
      <div style={{
        background: "var(--secondary-background-color)",
        border: "1px solid var(--border-color)",
        borderRadius: 8,
        padding: "20px 24px",
        marginBottom: 32,
        fontFamily: "monospace",
        fontSize: 13,
      }}>
        <div style={{ color: "var(--secondary-text-color)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600, marginBottom: 14 }}>
          Data flow
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 100, textAlign: "right", color: "var(--primary-text-color)", fontWeight: 600 }}>Your app</span>
            <span style={{ color: "#0073ea", fontWeight: 700 }}>⇄</span>
            <span style={{ color: "#0073ea" }}>SDK (postMessage)</span>
            <span style={{ color: "#0073ea", fontWeight: 700 }}>⇄</span>
            <span style={{ color: "var(--primary-text-color)" }}>monday window</span>
            <span style={{ color: "var(--secondary-text-color)", fontSize: 11, marginLeft: 4 }}>(context, events, actions, storage)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 100, textAlign: "right", color: "var(--primary-text-color)", fontWeight: 600 }}>Your app</span>
            <span style={{ color: "#9c27b0", fontWeight: 700 }}>→</span>
            <span style={{ color: "#9c27b0" }}>GraphQL API (HTTP)</span>
            <span style={{ color: "#9c27b0", fontWeight: 700 }}>→</span>
            <span style={{ color: "var(--primary-text-color)" }}>monday data</span>
            <span style={{ color: "var(--secondary-text-color)", fontSize: 11, marginLeft: 4 }}>(boards, items, columns, users)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 100, textAlign: "right", color: "var(--primary-text-color)", fontWeight: 600 }}>Your server</span>
            <span style={{ color: "#e44258", fontWeight: 700 }}>←</span>
            <span style={{ color: "#e44258" }}>Webhooks (HTTP POST)</span>
            <span style={{ color: "#e44258", fontWeight: 700 }}>←</span>
            <span style={{ color: "var(--primary-text-color)" }}>monday events</span>
            <span style={{ color: "var(--secondary-text-color)", fontSize: 11, marginLeft: 4 }}>(item created, column changed, etc.)</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 32 }}>
        <ConceptCard
          title="The SDK"
          subtitle="monday-sdk-js"
          direction="your app ⇄ monday window"
          color="#0073ea"
          description="The SDK is not an API. It uses postMessage, the browser's built-in way for iframes to talk to their parent window. No HTTP requests involved. This is why it only works when your app is actually running inside monday.com. Load your app on plain localhost with no tunnel and every SDK call just hangs silently. Nothing errors. It just does nothing. Through the SDK you can read who the user is, which board you're on, what theme they're using, real-time board events, native monday UI like toasts and confirm dialogs, and a simple key-value store tied to your app install."
          whenToUse={[
            "Reading the current context (board, user, theme)",
            "Reacting to board interactions in real-time",
            "Triggering native monday UI (toasts, dialogs)",
            "Storing small per-install config values",
            "Detecting which feature type your app is in",
          ]}
          notFor={[
            "Fetching board data or items (use the API)",
            "Server-side logic (no server involved)",
            "Receiving events from outside monday (use webhooks)",
          ]}
          examples={["monday.get('context')", "monday.listen('events')", "monday.execute('notice')", "monday.storage"]}
          route="/app-context"
        />

        <ConceptCard
          title="The GraphQL API"
          subtitle="api.monday.com/v2"
          direction="your app → monday data"
          color="#9c27b0"
          description="A plain HTTP API. You POST to api.monday.com/v2 with a GraphQL query in the body and monday sends JSON back. GraphQL just means you describe the shape you want and that's exactly what comes back, without extra fields you didn't ask for. Nothing happens automatically. You ask, you get. Want items? Ask. Want to create one? Ask. When your app runs inside monday, the SDK handles auth for you. You never touch API keys in the frontend. The token is tied to whoever is using your app at that moment. On the server side you'd use OAuth or a personal API token instead."
          whenToUse={[
            "Reading boards, items, columns, users, workspaces",
            "Creating, updating, or deleting items",
            "Querying updates (comments) on items",
            "Managing subitems",
            "Any time you need monday data",
          ]}
          notFor={[
            "Real-time event streaming (poll or use webhooks instead)",
            "Talking to the monday.com window/iframe (use the SDK)",
            "Receiving push events (use webhooks)",
          ]}
          examples={["boards { id name }", "items_page(cursor)", "create_item", "change_multiple_column_values"]}
          route="/get-boards"
        />

        <ConceptCard
          title="Webhooks"
          subtitle="monday.com → your server"
          direction="monday → your server"
          color="#e44258"
          description="With webhooks, monday calls you instead of the other way around. You register one by saying: when this event happens on this board, POST to this URL. After that, whenever the event fires, monday sends a JSON payload to your endpoint. You don't ask for anything. It just arrives. One thing that trips people up: webhooks are server-side only. Your React app can't receive them. Browsers don't accept incoming connections. You need a public HTTPS URL, which means a proper server, a serverless function, or a tool like Make. Make is the fastest way to get started because you don't need to write any server code at all."
          whenToUse={[
            "React to monday events on a server in real-time",
            "Sync monday data to an external database",
            "Trigger external workflows when items change",
            "Build automations that run outside monday",
          ]}
          notFor={[
            "Frontend event reactions (use monday.listen instead)",
            "Fetching data on demand (use the API)",
            "Anything that needs to happen inside the browser",
          ]}
          examples={["item.created", "change_column_value", "create_update", "create_webhook mutation"]}
          route="/webhooks"
        />
      </div>

      <div style={{
        background: "var(--secondary-background-color)",
        border: "1px solid var(--border-color)",
        borderRadius: 8,
        padding: 20,
      }}>
        <div style={{ fontWeight: 700, marginBottom: 12 }}>Most apps use all three</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5, color: "var(--secondary-text-color)", lineHeight: 1.6 }}>
          <div><strong style={{ color: "var(--primary-text-color)" }}>On load:</strong> SDK reads context to get the boardId, then the API fetches that board's items, then your app renders them.</div>
          <div><strong style={{ color: "var(--primary-text-color)" }}>User does something:</strong> API mutation creates or updates an item, SDK fires a toast to confirm it worked.</div>
          <div><strong style={{ color: "var(--primary-text-color)" }}>Background sync:</strong> A webhook fires when an item changes on any board, your server picks it up, syncs to an external database, and stamps a column back via the API.</div>
        </div>
      </div>
    </div>
  );
}
