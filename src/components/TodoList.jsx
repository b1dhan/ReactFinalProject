import TodoItem from "./TodoItem";

function TodoList({ tasks, deleteTask, toggleTask, openId, toggleInfo }) {
  return (
    <ul>
      {tasks.map(task => (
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
  );
}

export default TodoList;
