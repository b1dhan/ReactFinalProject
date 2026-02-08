function TodoInput({ text, info, setText, setInfo, addTask }) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && text.trim()) {
      addTask();
    }
  };

  return (
    <div className="todo-input-container">
      <input
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
      />

      <input
        placeholder="Add details (optional)"
        value={info}
        onChange={(e) => setInfo(e.target.value)}
        onKeyPress={handleKeyPress}
      />

      <button className="add-task-btn" onClick={addTask}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Task
      </button>
    </div>
  );
}

export default TodoInput;
