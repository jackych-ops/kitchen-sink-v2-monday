import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";

const CODE = `import mondaySdk from "monday-sdk-js";

const monday = mondaySdk();

// One-time read
monday.get("context").then((res) => {
  console.log(res.data);
  // {
  //   boardId: 1234567890,
  //   workspaceId: 98765,
  //   theme: "light",
  //   user: { id: 12345, isAdmin: true, isGuest: false, isViewOnly: false },
  //   account: { id: "12345678" },
  //   instanceType: "board_view",
  // }
});

// Subscribe to context changes (e.g. user switches theme)
monday.listen("context", (res) => {
  setContext(res.data);
});`;

export function AppContext() {
  const { context, isLoading } = useMondayContext();

  return (
    <ExampleShell
      title="App Context"
      description="The context object is your app's entry point into the monday.com environment. It tells you which board you're on, who the current user is, the active theme, and how your app is being rendered. Available via monday.get('context') and kept live with monday.listen('context')."
      docUrl="https://developer.monday.com/apps/docs/mondayget#context"
      codeSnippet={CODE}
    >
      {isLoading ? (
        <p style={{ color: "var(--secondary-text-color)" }}>Loading context…</p>
      ) : (
        <>
          <div className="info-callout">
            Context updates automatically when the user changes theme or navigates between boards. The <strong>listen('context')</strong> subscription fires on every change.
          </div>
          <div className="result-label">Context object</div>
          <div className="result-box">{JSON.stringify(context, null, 2)}</div>
        </>
      )}
    </ExampleShell>
  );
}
