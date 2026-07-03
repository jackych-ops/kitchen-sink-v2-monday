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
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div>
      <div className="example-header">
        <h1 className="example-title">{title}</h1>
        <p className="example-description">{description}</p>
        {docUrl && (
          <a className="example-doc-link" href={docUrl} target="_blank" rel="noreferrer">
            API Reference ↗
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

          {tab === "code" && (
            <div className="example-tab-actions">
              <button
                className={`copy-btn ${copied ? "copied" : ""}`}
                onClick={handleCopy}
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
            </div>
          )}
        </div>

        {tab === "live" ? (
          <div className="example-live">{children}</div>
        ) : (
          <div className="example-code">
            <SyntaxHighlighter
              language="typescript"
              style={atomOneDark}
              customStyle={{ margin: 0, borderRadius: 0, fontSize: 12.5, lineHeight: 1.65, padding: "20px 24px" }}
              showLineNumbers
              lineNumberStyle={{ color: "#555", minWidth: "2.5em" }}
            >
              {codeSnippet}
            </SyntaxHighlighter>
          </div>
        )}
      </div>
    </div>
  );
}
