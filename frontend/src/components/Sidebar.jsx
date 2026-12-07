export default function Sidebar({ view, setView }) {
  const items = [
    { key: "dashboard", label: "📊 Dashboard" },
    { key: "tasks", label: "🗂️ Tasks" },
    { key: "team", label: "👥 Team" },
    { key: "about", label: "ℹ️ About" },
  ];

  return (
    <div className="sidebar">
      <div className="brand">
        <span className="dot" /> TaskFlow
      </div>
      {items.map((item) => (
        <div
          key={item.key}
          className={`nav-item ${view === item.key ? "active" : ""}`}
          onClick={() => setView(item.key)}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
}
