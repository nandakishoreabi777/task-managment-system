import Navbar from "../components/Navbar.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import { StatusBadge } from "../components/TaskCard.jsx";

export default function Dashboard({ tasks, onAddTask }) {
  const total = tasks.length;
  const counts = {
    Pending: tasks.filter((t) => t.status === "Pending").length,
    "In Progress": tasks.filter((t) => t.status === "In Progress").length,
    Completed: tasks.filter((t) => t.status === "Completed").length,
  };
  const pct = (s) => (total ? Math.round((counts[s] / total) * 100) : 0);

  const recent = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div>
      <Navbar
        title="Welcome back, Kiriprasath"
        subtitle="Here's what's happening with your tasks today."
        actionLabel="+ Quick Add Task"
        onAction={onAddTask}
      />
      <SummaryCards tasks={tasks} />

      <div className="stack">
        <div className="panel">
          <h2>Task distribution</h2>
          <div style={{ fontSize: 13, color: "var(--muted)", display: "flex", justifyContent: "space-between" }}>
            <span>Pending {pct("Pending")}%</span>
            <span>In Progress {pct("In Progress")}%</span>
            <span>Completed {pct("Completed")}%</span>
          </div>
          <div className="dist-bar">
            <div style={{ width: `${pct("Pending")}%`, background: "#CA8A04" }} />
            <div style={{ width: `${pct("In Progress")}%`, background: "#2563EB" }} />
            <div style={{ width: `${pct("Completed")}%`, background: "#16A34A" }} />
          </div>
        </div>

        <div className="panel" style={{ flex: 2, minWidth: 300 }}>
          <h2>Recent tasks</h2>
          <table>
            <thead>
              <tr><th>Title</th><th>Status</th><th>Created</th></tr>
            </thead>
            <tbody>
              {recent.length ? recent.map((t) => (
                <tr key={t._id}>
                  <td>{t.title}</td>
                  <td><StatusBadge status={t.status} /></td>
                  <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                </tr>
              )) : (
                <tr><td colSpan="3" className="empty">No tasks yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
