function TodoItem({ task, deleteTask, toggleTask, openId, toggleInfo }) {
  return (
    <li>
      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            flex: 1
          }}
        >
          {task.text}
        </span>

        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "↩" : "✔"}
        </button>

        <button onClick={() => toggleInfo(task.id)}>ⓘ</button>

        <button onClick={() => deleteTask(task.id)}>❌</button>
      </div>

      {openId === task.id && (
        <p style={{ marginTop: "5px", marginLeft: "0" }}>
          {task.info || "No info provided"}
        </p>
      )}
    </li>
  );
}

export default TodoItem;
