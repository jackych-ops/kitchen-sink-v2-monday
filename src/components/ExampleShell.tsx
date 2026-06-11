import { useState } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

type Props = {
  title: string;
  description: string;
  docUrl?: string;
  codeSnippet: string;
  children: React.ReactNode;
};

export function ExampleShell({ title, description, docUrl, codeSnippet, children }: Props) {
  const [tab, setTab] = useState<"live" | "code">("live");

  return (
    <div>
      <div className="example-header">
        <h1 className="example-title">{title}</h1>
        <p className="example-description">{description}</p>
        {docUrl && (
          <a className="example-doc-link" href={docUrl} target="_blank" rel="noreferrer">
            API Reference →
          </a>
        )}
      </div>

      <div className="example-shell">
        <div className="example-tabs">
          <button
            className={`example-tab ${tab === "live" ? "active" : ""}`}
            onClick={() => setTab("live")}
          >
            Live
          </button>
          <button
            className={`example-tab ${tab === "code" ? "active" : ""}`}
            onClick={() => setTab("code")}
          >
            Code
          </button>
        </div>

        {tab === "live" ? (
          <div className="example-live">{children}</div>
        ) : (
          <div className="example-code">
            <SyntaxHighlighter
              language="typescript"
              style={atomOneDark}
              customStyle={{ margin: 0, borderRadius: 0, fontSize: 13 }}
            >
              {codeSnippet}
            </SyntaxHighlighter>
          </div>
        )}
      </div>
    </div>
  );
}
