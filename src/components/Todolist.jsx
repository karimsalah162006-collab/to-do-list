import { useState, useEffect, useRef } from "react";
import "../styles/Todolist.css";
function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn JavaScript DOM", completed: false },
    { id: 2, text: "Build a To-Do App", completed: true },
    { id: 3, text: "Design a responsive Dashboard", completed: false },
  ]);
  const [taskInput, setTaskInput] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const clickSoundRef = useRef(null);
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
    }
  }, [isDarkMode]);
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const handleToggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
    clickSoundRef.current.play();
  };
  const progressPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;
    const newTask = {
      id: Date.now(),
      text: taskInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className="app-container" dir="ltr">
      <audio ref={clickSoundRef} src="/sounds/click.mp3" preload="auto" />
      <button
        className={`theme-toggle ${isDarkMode ? "dark" : "light"}`}
        onClick={handleToggleTheme}
        aria-label="Toggle Theme"
      >
        <div className="toggle-thumb">{isDarkMode ? "🌙" : "☀️"}</div>
      </button>

      <div className="grid-container">
        <div className="dashboard-card">
          <div>
            <h2 className="dashboard-title">📊Dashboard</h2>
            <div className="stats-grid">
              <div className="stat-box">
                <p className="stat-label">Total Tasks</p>
                <p className="stat-number text-white">{totalTasks}</p>
              </div>
              <div className="stat-box">
                <p className="stat-label">Completed</p>
                <p className="stat-number text-sky">{completedTasks}</p>
              </div>
              <div className="stat-box">
                <p className="stat-label">Pending</p>
                <p className="stat-number text-blue">{pendingTasks}</p>
              </div>

              <div className="stat-box">
                <p className="stat-label">Progress</p>
                <p className="stat-number text-cyan">{progressPercentage}%</p>
              </div>
            </div>
          </div>

          <div className="footer-text">Coding Arena Challenge ⭐</div>
        </div>

        <div className="todo-card">
          <h1 className="todo-title">Daily Tasks 🚀</h1>

          <form onSubmit={handleAddTask} className="todo-form">
            <input
              type="text"
              placeholder="Add a new task..."
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              className="todo-input"
            />
            <button type="submit" className="todo-button">
              Add
            </button>
          </form>

          <div className="tasks-list">
            {tasks.length === 0 ? (
              <p className="empty-message">
                No tasks found. Start by adding one! ✨
              </p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? "task-completed" : ""}`}
                >
                  <div
                    className="task-content"
                    onClick={() => handleToggleComplete(task.id)}
                  >
                    <div
                      className={`checkbox ${task.completed ? "checkbox-active" : ""}`}
                    >
                      {task.completed && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="check-icon"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                    <span
                      className={`task-text ${task.completed ? "text-line-through" : ""}`}
                    >
                      {task.text}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="delete-button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="trash-icon"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoApp;
