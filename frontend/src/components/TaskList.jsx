import TaskCard from "./TaskCard.jsx";

export default function TaskList({ tasks, onEdit, onDelete, onCycleStatus }) {
  if (!tasks.length) {
    return <div className="empty">No tasks match your search/filter.</div>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Description</th>
          <th>Status</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onCycleStatus={onCycleStatus}
          />
        ))}
      </tbody>
    </table>
  );
}
