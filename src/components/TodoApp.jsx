import React, { useState, useEffect } from 'react';

const TodoApp = () => {
  // 1. Initialize state. 
  // We check LocalStorage immediately so tasks persist on refresh.
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("myTodoTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [input, setInput] = useState("");

  // 2. useEffect to save tasks whenever the 'tasks' array changes
  useEffect(() => {
    localStorage.setItem("myTodoTasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) 
      return; // Don't add empty tasks

    const newTask = { //obj
      id: Date.now(), // Unique ID for the key prop
      text: input
    };

    setTasks([...tasks, newTask]);
    setInput(""); // Clear input field
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
  };
  return (
    
  <div className="todo-container">
    <h2>My Tasks</h2>
    <form className="todo-form" onSubmit={addTask}>
      <input className="todo-input" type="text" value={input} onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"/>
      <button className="add-button" type="submit">Add</button>
    </form>

    <ul className="todo-list">
      {tasks.length === 0 ? (<p className="empty-msg">No tasks today! Rest up.</p>):(tasks.map((task) => (
          <li key={task.id} className="todo-item">
            <span>{task.text}</span>
            <button  className="delete-button" onClick={() => deleteTask(task.id)}> Delete</button>
          </li>
        ))
      )}
    </ul>
  </div>
 


)};
export default TodoApp;

