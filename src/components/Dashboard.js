import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { getUserRole } from "../utils/auth";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const role = getUserRole(); // admin | user

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const updateTask = async () => {
    if (!title || !editId) return;
    await API.put(`/tasks/${editId}`, { title });
    setTitle("");
    setEditId(null);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="w-full max-w-2xl bg-white p-6 rounded shadow">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Dashboard</h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {/* Add / Update */}
      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 border p-2 rounded"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {editId ? (
          <button
            onClick={updateTask}
            className="bg-yellow-500 text-white px-4 rounded"
          >
            Update
          </button>
        ) : (
          <button
            onClick={addTask}
            className="bg-blue-600 text-white px-4 rounded"
          >
            Add
          </button>
        )}
      </div>

      {/* Task List */}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task._id}
            className="flex justify-between items-center bg-gray-100 p-2 rounded"
          >
            <span>{task.title}</span>

            <div className="flex gap-2">
              {/* Admin-only Update */}
              {role === "admin" && (
                <button
                  onClick={() => {
                    setTitle(task.title);
                    setEditId(task._id);
                  }}
                  className="text-blue-600 text-sm"
                >
                  Update
                </button>
              )}

              <button
                onClick={() => deleteTask(task._id)}
                className="text-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
