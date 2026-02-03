import { useState, useEffect } from "react";

function App(){
const [text,setText]=useState("");
const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
const [info, setInfo] = useState("");
const pendingCount = tasks.filter((task) => task.status === "pending").length;
const [openId, setOpenId] = useState(null);


  function addTask(){
    if (text === "") return;
     const newTask = {
    id: Date.now(),   
    title: text,      
    info: info,      
    status: "pending" 
  };
    setTasks([...tasks,newTask]);
    setText("");
    setInfo("");
  }

  function deleteTask(id){
    setTasks(tasks.filter((task)=>task.id!==id))
  }

  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  function toggleStatus(id) {
  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, status: task.status === "pending" ? "completed" : "pending" }
        : task
    )
  );
}


  return (
  <div>
    <h1>To Do MiniApp</h1>
    <p>Pending tasks: {pendingCount}</p>
    <input
     value={text}
     onChange={(e)=>setText(e.target.value)
     }
     />
    <input
     placeholder="Task info"
     value={info}
     onChange={(e) => setInfo(e.target.value)}
     />

     <button onClick={addTask}>Add</button>

<ul>
  {tasks.map((task)=>(
    <li key={task.id}>
       <span
    style={{
      textDecoration: task.status === "completed" ? "line-through" : "none"
    }}
    >
      {task.title}
      </span>
      <button onClick={() => toggleStatus(task.id)}>
       {task.status === "pending" ? "✔" : "↩"}
      </button>
      <button onClick={() =>
      setOpenId(openId === task.id ? null : task.id)
      }>
      Info
      </button>
      <button onClick={()=>deleteTask(task.id)}>❌</button>
      {openId === task.id && <p>{task.info}</p>}

      </li>
  ))}
</ul>
  </div>
  )
}



export default App;
