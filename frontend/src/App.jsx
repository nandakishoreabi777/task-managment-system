import { useState, useEffect, useCallback } from "react";
import Sidebar from "./components/Sidebar.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TeamSection from "./components/TeamSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tasks from "./pages/Tasks.jsx";
import { STATUSES } from "./components/TaskCard.jsx";
import * as api from "./api/tasks.js";

export default function App() {
  const [view, setView] = useState("dashboard");
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.fetchTasks({ search, status: filter });
      setTasks(data);
      setError("");
    } catch (err) {
      setError("Could not reach the backend. Is the API server running?");
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleEdit = (task) => {
    setEditing(task);
    setFormOpen(true);
  };

  const handleSave = async (data) => {
    if (editing) {
      await api.updateTask(editing._id, data);
    } else {
      await api.createTask(data);
    }
    setFormOpen(false);
    loadTasks();
  };

  const handleDelete = async (task) => {
    await api.deleteTask(task._id);
    loadTasks();
  };

  const handleCycleStatus = async (task) => {
    const next = STATUSES[(STATUSES.indexOf(task.status) + 1) % STATUSES.length];
    await api.updateTask(task._id, { status: next });
    loadTasks();
  };

  return (
    <div className="app">
      <Sidebar view={view} setView={setView} />
      <div className="main">
        {error && <div className="panel" style={{ borderColor: "#FECACA", color: "#B91C1C" }}>{error}</div>}

        {view === "dashboard" && <Dashboard tasks={tasks} onAddTask={handleAdd} />}

        {view === "tasks" && (
          <Tasks
            tasks={tasks}
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            onAddTask={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onCycleStatus={handleCycleStatus}
          />
        )}

        {view === "team" && (
          <div>
            <div className="topbar"><div><h1>Team Members</h1><p>The team behind this internship project.</p></div></div>
            <TeamSection />
          </div>
        )}

        {view === "about" && (
          <div>
            <div className="topbar"><div><h1>About the project</h1><p>Task Management System — MERN Stack internship project.</p></div></div>
            <AboutSection />
          </div>
        )}
      </div>

      <TaskForm
        open={formOpen}
        initial={editing}
        onSave={handleSave}
        onClose={() => setFormOpen(false)}
      />
    </div>
  );
}
