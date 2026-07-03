import { useBoardData } from "@/context/BoardDataContext";

type Props = {
  value: string;
  onChange: (id: string) => void;
  style?: React.CSSProperties;
};

const baseStyle: React.CSSProperties = {
  padding: "6px 10px",
  border: "1px solid var(--border-color)",
  borderRadius: 4,
  background: "var(--primary-background-color)",
  color: "var(--primary-text-color)",
  fontSize: 13,
};

export function GroupSelect({ value, onChange, style }: Props) {
  const { groups, isLoading } = useBoardData();

  if (groups.length === 0) {
    return (
      <input
        placeholder={isLoading ? "Loading groups…" : "Group ID (optional)"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...baseStyle, width: 180, ...style }}
      />
    );
  }

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ ...baseStyle, width: 200, ...style }}
    >
      <option value="">Any group</option>
      {groups.map((group) => (
        <option key={group.id} value={group.id}>
          {group.title}
        </option>
      ))}
    </select>
  );
}
