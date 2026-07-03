import { useState } from "react";

type Props = {
  label?: string;
  data: unknown;
};

export function ResultBox({ label, data }: Props) {
  const [copied, setCopied] = useState(false);
  const text = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div>
      <div className="result-box">
        <div className="result-box-header">
          <span className="result-label" style={{ margin: 0 }}>
            {label ?? "Response"}
          </span>
          <button
            className={`copy-btn ${copied ? "copied" : ""}`}
            onClick={handleCopy}
          >
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>
        <div className="result-box-content">{text}</div>
      </div>
    </div>
  );
}
