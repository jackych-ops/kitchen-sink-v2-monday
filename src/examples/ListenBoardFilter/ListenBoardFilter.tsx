import { useEffect, useState } from "react";
import { Button } from "@vibe/core";
import monday from "@/services/monday";
import { ExampleShell } from "@/components/ExampleShell";

const CODE = `import mondaySdk from "monday-sdk-js";
const monday = mondaySdk();

// Listen to the board's filter state
// Fires whenever the user adds, removes, or changes a filter on the board
monday.listen("filter", (res) => {
  const filters = res.data;
  // Array of active filter rules. Empty array means no filters.
  // [
  //   {
  //     columnId: "status",
  //     columnType: "color",
  //     operator: "any_of",
  //     value: [1, 2]   // status label indices
  //   }
  // ]
  applyFiltersToMyUI(filters);
});

// Good for: custom board views (charts, calendars, kanbans)
// where you want to mirror the filters the user set on the main table.`;

type FilterEntry = {
  id: number;
  time: string;
  data: string;
};

export function ListenBoardFilter() {
  const [filters, setFilters] = useState<FilterEntry[]>([]);
  const [listening, setListening] = useState(false);
  const [current, setCurrent] = useState<string>("(not listening yet)");

  useEffect(() => {
    if (!listening) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const unsub = monday.listen("filter", (res: any) => {
      const raw = JSON.stringify(res.data, null, 2);
      setCurrent(raw);
      setFilters((prev) => [
        { id: Date.now(), time: new Date().toLocaleTimeString(), data: raw },
        ...prev.slice(0, 19),
      ]);
    });

    return () => {
      if (typeof unsub === "function") unsub();
    };
  }, [listening]);

  return (
    <ExampleShell
      title="Listen to Board Filter"
      description="When your app renders a custom view of a board (chart, calendar, kanban), it should respect whatever filters the user has set on the board. monday.listen('filter') fires every time the filter state changes and gives you the active rules so you can apply them to your own UI."
      docUrl="https://developer.monday.com/apps/docs/mondaylisten#filter"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="info-callout">
          Try it: start listening, then add or remove a filter on your board (the filter icon in the board header). Each change fires here.
        </div>

        <div className="field-row">
          <Button
            onClick={() => setListening((v) => !v)}
            kind={listening ? "secondary" : "primary"}
            size="small"
          >
            {listening ? "Stop listening" : "Start listening"}
          </Button>
          {listening && <span style={{ fontSize: 12, color: "var(--positive-color)" }}>● Live</span>}
        </div>

        <div>
          <div className="result-label">Current filter state</div>
          <div className="result-box">{current}</div>
        </div>

        {filters.length > 0 && (
          <div>
            <div className="result-label">Filter change history</div>
            <div className="event-log">
              {filters.map((f) => (
                <div key={f.id} className="event-entry">
                  <div className="event-time">{f.time}</div>
                  <div>{f.data}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ExampleShell>
  );
}
