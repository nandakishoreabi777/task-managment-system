export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by task title or description..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
