function TodoInput({ text, info, setText, setInfo, addTask }) {
  return (
    <div>
      <input
        placeholder="Task title"
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <input
        placeholder="Task info"
        value={info}
        onChange={e => setInfo(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default TodoInput;
