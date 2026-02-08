import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PendingTasks from "./pages/PendingTasks";
import CompletedTasks from "./pages/CompletedTasks";

function App() {
  const [text, setText] = useState("");
  const [info, setInfo] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [openId, setOpenId] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function addTask() {
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text,
      info,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
    setInfo("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
    if (openId === id) setOpenId(null);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function toggleInfo(id) {
    setOpenId(openId === id ? null : id);
  }

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Navbar
        pendingCount={pendingCount}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                tasks={tasks}
                addTask={addTask}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
                openId={openId}
                toggleInfo={toggleInfo}
                text={text}
                setText={setText}
                info={info}
                setInfo={setInfo}
              />
            }
          />
          <Route
            path="/pending"
            element={
              <PendingTasks
                tasks={tasks}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
                openId={openId}
                toggleInfo={toggleInfo}
              />
            }
          />
          <Route
            path="/completed"
            element={
              <CompletedTasks
                tasks={tasks}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
                openId={openId}
                toggleInfo={toggleInfo}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
