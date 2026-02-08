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
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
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
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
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
