import { useState } from "react";
import "./App.css";

export default function TodoPage() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editTaskIndex, setEditTaskIndex] = useState(-1);

  const handleChange = (e) => setTask(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    if (editTaskIndex === -1) {
      setTasks([...tasks, task]);
    } else {
      const newTasks = [...tasks];
      newTasks[editTaskIndex] = task;
      setTasks(newTasks);
      setEditTaskIndex(-1);
    }
    setTask("");
  };

  const deleteTask = (index) =>
    setTasks(tasks.filter((_, i) => i !== index));

  const editTask = (index) => {
    setTask(tasks[index]);
    setEditTaskIndex(index);
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>

      <form onSubmit={handleSubmit} className="form">
        <input type="text" value={task} onChange={handleChange} placeholder="Enter a task" />
        <button type="submit">
          {editTaskIndex === -1 ? "Add Task" : "Update Task"}
        </button>
      </form>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>
            <span>{t}</span>
            <button className="btn edit" onClick={() => editTask(index)}>Edit</button>
            <button className="btn delete" onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className="empty">No tasks added yet.</p>}
    </div>
  );
}
