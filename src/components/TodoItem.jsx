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
              <iconify-icon icon="feather:rotate-ccw" width="16" height="16"></iconify-icon>
            ) : (
              <iconify-icon icon="feather:check" width="16" height="16"></iconify-icon>
            )}
          </button>

          <button
            className="task-btn info-btn"
            onClick={() => toggleInfo(task.id)}
            title="Show details"
          >
            <iconify-icon icon="feather:info" width="16" height="16"></iconify-icon>
          </button>

          <button
            className="task-btn delete-btn"
            onClick={() => deleteTask(task.id)}
            title="Delete task"
          >
            <iconify-icon icon="feather:trash-2" width="16" height="16"></iconify-icon>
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
