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
          <iconify-icon icon="feather:check-circle" width="64" height="64"></iconify-icon>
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
