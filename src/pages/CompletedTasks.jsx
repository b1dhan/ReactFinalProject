import TodoItem from "../components/TodoItem";

function CompletedTasks({ tasks, deleteTask, toggleTask, openId, toggleInfo }) {
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Completed Tasks</h2>
        <p className="task-count">
          {completedTasks.length} task{completedTasks.length !== 1 ? "s" : ""} completed
        </p>
      </div>

      {completedTasks.length === 0 ? (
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
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h3>No completed tasks yet</h3>
          <p>Complete some tasks and they'll appear here!</p>
        </div>
      ) : (
        <ul className="task-list">
          {completedTasks.map((task) => (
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

export default CompletedTasks;
