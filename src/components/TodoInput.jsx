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
        <iconify-icon icon="feather:plus" width="18" height="18"></iconify-icon>
        Add Task
      </button>
    </div>
  );
}

export default TodoInput;
