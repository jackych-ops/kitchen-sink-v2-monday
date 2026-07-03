import { useMondayContext } from "@/hooks/useMondayContext";
import { ExampleShell } from "@/components/ExampleShell";
import { ResultBox } from "@/components/ResultBox";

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
      description="Context is how your app finds out where it is and who's using it. Which board, which user, what theme, which feature type. Read it once on load with monday.get('context'), then subscribe to changes with monday.listen('context'). Theme switches and board navigation both trigger the listener."
      docUrl="https://developer.monday.com/apps/docs/mondayget#context"
      codeSnippet={CODE}
    >
      {isLoading ? (
        <p style={{ color: "var(--secondary-text-color)" }}>Loading context…</p>
      ) : (
        <>
          <div className="info-callout">
            Context updates when the user changes theme or navigates between boards. The <strong>listen('context')</strong> subscription fires on every change, so you don't need to poll.
          </div>
          <ResultBox label="Context object" data={context} />
        </>
      )}
    </ExampleShell>
  );
}
