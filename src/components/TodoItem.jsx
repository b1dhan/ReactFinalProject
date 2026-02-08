function TodoItem({ task, deleteTask, toggleTask, openId, toggleInfo }) {
  return (
    <li className="task-item">
      <div className="task-item-header">
        <span className={`task-text ${task.completed ? "completed" : ""}`}>
          {task.text}
        </span>

        <div className="task-actions">
          <button
            className={`task-btn ${task.completed ? "undo-btn" : "complete-btn"}`}
            onClick={() => toggleTask(task.id)}
            title={task.completed ? "Mark as pending" : "Mark as complete"}
          >
            {task.completed ? (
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
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            ) : (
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
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>

          <button
            className="task-btn info-btn"
            onClick={() => toggleInfo(task.id)}
            title="Show details"
          >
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
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </button>

          <button
            className="task-btn delete-btn"
            onClick={() => deleteTask(task.id)}
            title="Delete task"
          >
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
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>

      {openId === task.id && (
        <p className="task-info">
          {task.info || "No additional details provided"}
        </p>
      )}
    </li>
  );
}

export default TodoItem;
