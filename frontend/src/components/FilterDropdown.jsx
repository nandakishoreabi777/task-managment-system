const OPTIONS = ["All", "Pending", "In Progress", "Completed"];

export default function FilterDropdown({ value, onChange, onClear }) {
  return (
    <>
      {OPTIONS.map((opt) => (
        <div
          key={opt}
          className={`chip ${value === opt ? "active" : ""}`}
          onClick={() => onChange(opt)}
        >
          {opt}
        </div>
      ))}
      <button className="btn secondary" onClick={onClear}>Clear filters</button>
    </>
  );
}
