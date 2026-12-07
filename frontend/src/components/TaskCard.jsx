const STATUSES = ["Pending", "In Progress", "Completed"];

export function StatusBadge({ status, onClick }) {
  const slug = status.replace(/\s/g, "");
  return (
    <span className={`badge ${slug}`} onClick={onClick} title="Click to change status" style={{ cursor: onClick ? "pointer" : "default" }}>
      {status}
    </span>
  );
}

export default function TaskCard({ task, onEdit, onDelete, onCycleStatus }) {
  return (
    <tr>
      <td>
        <strong>{task.title}</strong>
      </td>
      <td style={{ color: "var(--muted)", maxWidth: 260 }}>{task.description || "—"}</td>
      <td>
        <StatusBadge status={task.status} onClick={() => onCycleStatus(task)} />
      </td>
      <td>{new Date(task.createdAt).toLocaleDateString()}</td>
      <td className="row-actions">
        <button className="icon-btn" onClick={() => onEdit(task)}>Edit</button>
        <button className="icon-btn del" onClick={() => onDelete(task)}>Delete</button>
      </td>
    </tr>
  );
}

export { STATUSES };
