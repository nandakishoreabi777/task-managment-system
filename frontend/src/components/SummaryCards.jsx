export default function SummaryCards({ tasks }) {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;

  const cards = [
    { label: "Total Tasks", value: total },
    { label: "Pending", value: pending },
    { label: "In Progress", value: inProgress },
    { label: "Completed", value: completed },
  ];

  return (
    <div className="cards">
      {cards.map((c) => (
        <div className="card" key={c.label}>
          <div className="num">{c.value}</div>
          <div className="lbl">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
