import TodoItem from "../components/TodoItem";

function PendingTasks({ tasks, deleteTask, toggleTask, openId, toggleInfo }) {
  const pendingTasks = tasks.filter((task) => !task.completed);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Pending Tasks</h2>
        <p className="task-count">
          {pendingTasks.length} task{pendingTasks.length !== 1 ? "s" : ""} remaining
        </p>
      </div>

      {pendingTasks.length === 0 ? (
        <div className="empty-state">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <h3>All caught up!</h3>
          <p>You have no pending tasks. Great job!</p>
        </div>
      ) : (
        <ul className="task-list">
          {pendingTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
              openId={openId}
              toggleInfo={toggleInfo}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default PendingTasks;
