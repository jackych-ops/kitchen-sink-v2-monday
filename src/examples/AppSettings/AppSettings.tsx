import { useEffect, useState } from "react";
import { Button } from "@vibe/core";
import monday from "@/services/monday";
import { ExampleShell } from "@/components/ExampleShell";

const CODE = `import mondaySdk from "monday-sdk-js";
const monday = mondaySdk();

// Read current settings values
monday.get("settings").then((res) => {
  console.log(res.data);
  // { myTextField: "hello", myDropdown: "option1", myToggle: true }
  // Keys match the field names you defined in the Feature Details tab
});

// Subscribe to changes. Fires whenever the user updates settings.
monday.listen("settings", (res) => {
  setSettings(res.data);
});

// Open the settings pane programmatically
monday.execute("openSettings");

// Settings are configured in the Developer Center under:
// Feature Details → View Setup → Settings section
// You define fields (text, dropdown, toggle, color, etc.)
// and they show up in the right panel of the board view.`;

type SettingsData = Record<string, unknown>;

export function AppSettings() {
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    monday.get("settings").then((res: any) => {
      setSettings(res.data as SettingsData);
      setIsLoading(false);
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    monday.listen("settings", (res: any) => {
      setSettings(res.data as SettingsData);
    });
  }, []);

  const openSettings = () => monday.execute("openSettings");

  return (
    <ExampleShell
      title="App Settings"
      description="Settings are config fields you define in the Developer Center, not in code. Users fill them in through the settings panel on the right side of the board view. Your app reads the current values with monday.get('settings') and listens for changes with monday.listen('settings'). The fields fire on every change so your UI can react immediately."
      docUrl="https://developer.monday.com/apps/docs/mondayget#settings"
      codeSnippet={CODE}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="info-callout">
          Settings fields are defined in the <strong>Developer Center</strong> under your feature, not in code. Common field types: text, dropdown, toggle, color picker, board column picker. Once defined, they show up in the View settings panel on the right side of the board view.
        </div>

        <Button onClick={openSettings} kind="secondary" size="small">
          Open settings panel
        </Button>

        {isLoading ? (
          <p style={{ color: "var(--secondary-text-color)", fontSize: 13 }}>Loading settings…</p>
        ) : (
          <>
            <div className="result-label">Current settings values</div>
            <div className="result-box">
              {Object.keys(settings ?? {}).length === 0
                ? "(no settings defined for this feature yet)"
                : JSON.stringify(settings, null, 2)}
            </div>
          </>
        )}
      </div>
    </ExampleShell>
  );
}
