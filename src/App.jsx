import { useEffect, useState } from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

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
      completed: false
    };

    setTasks([...tasks, newTask]);
    setText("");
    setInfo("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
    if (openId === id) setOpenId(null);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function toggleInfo(id) {
    setOpenId(openId === id ? null : id);
  }

  const pendingCount = tasks.filter(task => !task.completed).length;

  const [quote, setQuote] = useState(""); 
  function fetchQuote() {
  fetch("https://api.quotable.io/random")
    .then(res => res.json())
    .then(data => setQuote(`"${data.content}" — ${data.author}`))
    .catch(() => setQuote("Could not fetch quote."));
}


  return (
    <div className={darkMode ? "app dark" : "app light"}>

      <Header pendingCount={pendingCount} />

      <button onClick={fetchQuote} style={{ margin: "10px" }}>
      Show Motivation
      </button>
            {quote && (
            <p style={{ fontStyle: "italic", marginTop: "5px", maxWidth: "600px", textAlign: "center" }}>
             {quote}
            </p>
            )}

      <TodoInput
        text={text}
        info={info}
        setText={setText}
        setInfo={setInfo}
        addTask={addTask}
      />

      <button
        style={{ margin: "10px" }}
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <TodoList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
        openId={openId}
        toggleInfo={toggleInfo}
      />
    </div>
  );
}

export default App;
