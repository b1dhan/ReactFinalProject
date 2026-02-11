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
          <iconify-icon icon="feather:alert-circle" width="64" height="64"></iconify-icon>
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
