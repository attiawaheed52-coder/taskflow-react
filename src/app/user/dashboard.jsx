import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./dashboard.css";
import { getTasks, updateTask } from "../../app/core/services/task.service";
import CustomSelect from "../../app/shared/CustomSelect";

const STATUS_OPTIONS = [
  { value: "Pending", label: "Pending", dot: "#f59e0b" },
  { value: "Completed", label: "Completed", dot: "#10b981" },
  { value: "Overdue", label: "Overdue", dot: "#ef4444" },
];

const PRIORITY_OPTIONS = [
  { value: "High", label: "High", dot: "#ef4444" },
  { value: "Medium", label: "Medium", dot: "#f59e0b" },
  { value: "Low", label: "Low", dot: "#10b981" },
];

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [totalTasks, setTotalTasks] = useState(0);
  const [pendingTasks, setPendingTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const [overdueTasks, setOverdueTasks] = useState(0);

 useEffect(() => {
  const currentUser = localStorage.getItem("user");

  if (!currentUser) {
    navigate("/login", { replace: true });
    return;
  }

  setUser(JSON.parse(currentUser));
  loadTasks();
}, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
      setTotalTasks(data.length);
      setPendingTasks(data.filter((t) => t.status?.toLowerCase() === "pending").length);
      setCompletedTasks(data.filter((t) => t.status?.toLowerCase() === "completed").length);
      setOverdueTasks(data.filter((t) => t.status?.toLowerCase() === "overdue").length);
    } catch (error) {
      console.log(error);
    }
  };

  const changeStatus = async (task, status) => {
    try {
      await updateTask(task.id, { status });
      loadTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const changePriority = async (task, priority) => {
    try {
      await updateTask(task.id, { priority });
      loadTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.clear();
    window.location.replace("/login");
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="logo">
          <h2>TaskFlow ✨</h2>
        </div>
        <ul>
          <li><Link to="/user/dashboard">Dashboard</Link></li>
          <li><Link to="/user/my-tasks">My Tasks</Link></li>
          <li><Link to="/user/create-task">Create Task</Link></li>
          <li><Link to="/user/profile">Profile</Link></li>
          <li><Link to="/user/change-password">Change Password</Link></li>
        </ul>
      </div>
      <div className="main">
        <div className="topbar">
          <h1>Welcome back {user?.name} 👋</h1>
          <button onClick={logout}>Logout</button>
        </div>
        <div className="cards">
          <div className="card total">
            <h2>{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>
          <div className="card pending">
            <h2>{pendingTasks}</h2>
            <p>Pending</p>
          </div>
          <div className="card completed">
            <h2>{completedTasks}</h2>
            <p>Completed</p>
          </div>
          <div className="card overdue">
            <h2>{overdueTasks}</h2>
            <p>Overdue</p>
          </div>
        </div>
        <div className="task-section">
          <h2>Recent Tasks</h2>
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Status</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>
                    <CustomSelect
                      compact
                      value={task.status}
                      onChange={(status) => changeStatus(task, status)}
                      options={STATUS_OPTIONS}
                    />
                  </td>
                  <td>
                    <CustomSelect
                      compact
                      value={task.priority}
                      onChange={(priority) => changePriority(task, priority)}
                      options={PRIORITY_OPTIONS}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;