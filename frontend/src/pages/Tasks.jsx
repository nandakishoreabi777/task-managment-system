import Navbar from "../components/Navbar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import FilterDropdown from "../components/FilterDropdown.jsx";
import TaskList from "../components/TaskList.jsx";

export default function Tasks({
  tasks,
  search,
  setSearch,
  filter,
  setFilter,
  onAddTask,
  onEdit,
  onDelete,
  onCycleStatus,
}) {
  const clearFilters = () => {
    setSearch("");
    setFilter("All");
  };

  return (
    <div>
      <Navbar title="Tasks" subtitle="Create, update and track every task." actionLabel="+ Add Task" onAction={onAddTask} />
      <div className="panel">
        <div className="filters">
          <SearchBar value={search} onChange={setSearch} />
          <FilterDropdown value={filter} onChange={setFilter} onClear={clearFilters} />
        </div>
        <TaskList tasks={tasks} onEdit={onEdit} onDelete={onDelete} onCycleStatus={onCycleStatus} />
      </div>
    </div>
  );
}
