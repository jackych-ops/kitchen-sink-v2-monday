import { useEffect, useState } from "react";
import { Button } from "@vibe/core";
import monday from "@/services/monday";
import { ExampleShell } from "@/components/ExampleShell";

const CODE = `import mondaySdk from "monday-sdk-js";
const monday = mondaySdk();

// Listen to user interactions on the board
monday.listen("events", (res) => {
  const event = res.data;
  // event.type: the action type, e.g. "change_column_value"
  // event.data: payload specific to that event type

  // Common event types from the board:
  // "change_column_value"           user edits a cell
  // "change_multiple_column_values" bulk edit
  // "create_item"                   new item added
  // "delete_item"                   item deleted
  // "move_item"                     item moved between groups
});`;

type EventEntry = {
  id: number;
  time: string;
  type: string;
  raw: string;
};

export function ListenToEvents() {
  const [events, setEvents] = useState<EventEntry[]>([]);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    if (!listening) return;

    const unsub = monday.listen("events", (res: { data: { type: string } }) => {
      setEvents((prev) => [
        {
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          type: res.data?.type ?? "unknown",
          raw: JSON.stringify(res.data, null, 2),
        },
        ...prev.slice(0, 49),
      ]);
    });

    return () => {
      if (typeof unsub === "function") unsub();
    };
  }, [listening]);

  const clear = () => setEvents([]);

  return (
    <ExampleShell
      title="Listen to Events"
      description="monday.listen('events') streams board interactions to your app in real time. User edits a cell, creates an item, moves a row and your app hears about it immediately. This is SDK-based, so it only fires while your app is open. It has nothing to do with webhooks, which run on a server regardless of whether your app is open."
      docUrl="https://developer.monday.com/apps/docs/mondaylisten#events"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="info-callout">
          Start listening, then make changes on your board. Edit a cell, create an item, move a row. Events show up here as they happen.
        </div>

        <div className="field-row">
          <Button
            onClick={() => setListening((v) => !v)}
            kind={listening ? "secondary" : "primary"}
            size="small"
          >
            {listening ? "Stop listening" : "Start listening"}
          </Button>
          {events.length > 0 && (
            <Button onClick={clear} kind="tertiary" size="small">Clear</Button>
          )}
          {listening && (
            <span style={{ fontSize: 12, color: "var(--positive-color)" }}>
              ● Live
            </span>
          )}
        </div>

        {events.length === 0 ? (
          <p style={{ color: "var(--secondary-text-color)", fontSize: 13, margin: 0 }}>
            {listening ? "Waiting for events… try editing a cell on your board." : "Click Start to begin listening."}
          </p>
        ) : (
          <div className="event-log">
            {events.map((ev) => (
              <div key={ev.id} className="event-entry">
                <div className="event-time">{ev.time}</div>
                <strong>{ev.type}</strong>
                <div style={{ marginTop: 4, opacity: 0.7 }}>{ev.raw}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
