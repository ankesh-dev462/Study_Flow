
import { useNavigate } from "react-router-dom";
import { getTasks, deleteTasks } from "../services/taskServices";
import { useEffect, useState } from "react";

function TaskList() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTasks();
      setTasks(response.tasks || []);
    } catch (error) {
      console.error("Fetch Tasks Error:", error);
      setError("Unable to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Delete task
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTasks(id);

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) => task.task_id !== id
        )
      );
    } catch (error) {
      console.error("Delete Task Error:", error);
      alert("Unable to delete task.");
    }
  };

  // Summary calculations
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid">

      {/* Page Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold">My Tasks</h3>
          <p className="text-muted mb-0">
            Manage and track your study tasks.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/tasks/add")}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add Task
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger">
          {error}
          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={fetchTasks}
          >
            Retry
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Total Tasks</p>
              <h3 className="fw-bold">{totalTasks}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Completed Tasks</p>
              <h3 className="fw-bold text-success">
                {completedTasks}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <p className="text-muted mb-1">Pending Tasks</p>
              <h3 className="fw-bold text-warning">
                {pendingTasks}
              </h3>
            </div>
          </div>
        </div>

      </div>

      {/* Task Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h5 className="fw-bold mb-3">All Tasks</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">

              <thead className="table-light">
                <tr>
                  <th>Task Name</th>
                  <th>Subject</th>
                  <th>Due Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {tasks.length > 0 ? (
                  tasks.map((task) => (
                    <tr key={task.task_id}>
                      <td className="fw-semibold">
                        {task.task_name}
                      </td>

                      <td>
                        {task.subject_name || "No Subject"}
                      </td>

                      <td>
                        {task.due_date
                          ? new Date(task.due_date).toLocaleDateString()
                          : "No deadline"}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            task.priority === "high"
                              ? "bg-danger"
                              : task.priority === "medium"
                              ? "bg-warning text-dark"
                              : "bg-success"
                          }`}
                        >
                          {task.priority}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            task.status === "completed"
                              ? "bg-success"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {task.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          title="Edit Task"
                          onClick={() =>
                            navigate(`/tasks/edit/${task.task_id}`, {
                              state: { task },
                            })
                          }
                        >
                          <i className="bi bi-pencil"></i>
                        </button>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          title="Delete Task"
                          onClick={() => handleDelete(task.task_id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      <i className="bi bi-clipboard2-x fs-2 text-muted"></i>
                      <p className="text-muted mt-2 mb-0">
                        No tasks found. Add your first task!
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>
      </div>

    </div>
  );
}

export default TaskList;
