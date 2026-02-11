import { useState } from "react";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";

function Home({
  tasks,
  addTask,
  deleteTask,
  toggleTask,
  openId,
  toggleInfo,
  text,
  setText,
  info,
  setInfo,
}) {
  const [quote, setQuote] = useState("");

  function fetchQuote() {
    fetch("https://dummyjson.com/quotes/random")
      .then((res) => res.json())
      .then((data) => setQuote(`"${data.quote}" — ${data.author}`))
      .catch(() => setQuote("Could not fetch quote."));
  }

  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="page-container">
      <div className="welcome-section">
        <h2>Welcome to TaskFlow</h2>
        <p>Organize your tasks efficiently</p>

        {totalCount > 0 && (
          <div className="progress-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`,
                }}
              />
            </div>
            <span className="progress-text">
              {completedCount} of {totalCount} completed
            </span>
          </div>
        )}
      </div>

      <div className="motivation-section">
        <button className="motivation-btn" onClick={fetchQuote}>
          <iconify-icon icon="feather:zap" width="16" height="16"></iconify-icon>
          Get Motivated
        </button>
        {quote && <p className="quote-text">{quote}</p>}
      </div>

      <div className="input-section">
        <h3>Add New Task</h3>
        <TodoInput
          text={text}
          info={info}
          setText={setText}
          setInfo={setInfo}
          addTask={addTask}
        />
      </div>

      <div className="tasks-section">
        <h3>All Tasks</h3>
        {tasks.length === 0 ? (
          <div className="empty-state">
            <iconify-icon icon="feather:file-plus" width="48" height="48"></iconify-icon>
            <p>No tasks yet. Add one above!</p>
          </div>
        ) : (
          <TodoList
            tasks={tasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            openId={openId}
            toggleInfo={toggleInfo}
          />
        )}
      </div>
    </div>
  );
}

export default Home;
