import { useState, useEffect } from "react";

export default function TaskForm({ open, initial, onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setTitle(initial?.title || "");
      setDescription(initial?.description || "");
      setStatus(initial?.status || "Pending");
      setError("");
    }
  }, [open, initial]);

  if (!open) return null;

  const handleSave = () => {
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    onSave({ title: title.trim(), description: description.trim(), status });
  };

  return (
    <div className="modal-bg show">
      <div className="modal">
        <h3>{initial ? "Edit Task" : "Add Task"}</h3>

        <div className="field">
          <label>Task title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Prepare internship report"
          />
          {error && <div className="err" style={{ display: "block" }}>{error}</div>}
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details"
          />
        </div>

        <div className="field">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <div className="modal-actions">
          <button className="btn secondary" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}
