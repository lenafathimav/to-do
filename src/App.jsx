
import React,{useState} from 'react';
import Todo from "./Todo.jsx";
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState("all")


  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, {text:input,completed:false}]);  
      setInput('');
    }
  };

  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const completeTask = (index) => {
  const updatedTasks = tasks.map((task, i) =>
    i === index ? { ...task, completed: !task.completed } : task
  );

  setTasks(updatedTasks);
};

const editTask=(index,newText)=>{
  const updatedTasks = tasks.map((task,i)=>{
    if(i===index){
      return{...task,text:newText}
    }else{
      return task;
    }
  })
  setTasks(updatedTasks);
}

const filteredTasks = tasks.filter(task=>{
  if(filter === "completed"){
    return task.completed;

  }

  if(filter === "pending"){
    return !task.completed;
  }

  return true;
})


  return (

    <div className="app">
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
      
    <div className="filters">
  <button onClick={() => setFilter("all")}>All</button>
  <button onClick={() => setFilter("completed")}>Completed</button>
  <button onClick={() => setFilter("pending")}>Pending</button>
</div>

      <ul>
  {filteredTasks.map((task, index) => (
    <Todo
      key={index}
      task={task}
      onDelete={() => removeTask(index)}
      onToggle={() => completeTask(index)}
      onEdit={(newText)=>editTask(index,newText)}
    />
  ))}
</ul>
    </div>
  );
}

export default App;