import { useBoardData } from "@/context/BoardDataContext";

type Props = {
  value: string;
  onChange: (id: string) => void;
  placeholder?: string;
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

export function ItemSelect({ value, onChange, placeholder = "Item ID", style }: Props) {
  const { items, isLoading } = useBoardData();

  if (items.length === 0) {
    return (
      <input
        type="number"
        placeholder={isLoading ? "Loading items…" : placeholder}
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
      style={{ ...baseStyle, width: 240, ...style }}
    >
      <option value="">Select an item</option>
      {items.map((item) => (
        <option key={item.id} value={item.id}>
          {item.name} ({item.id})
        </option>
      ))}
    </select>
  );
}
