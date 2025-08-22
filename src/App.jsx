import { useState } from "react";
import "./App.css";
import TaskItem from "./Components/TaskItem";

function App() {
  const [newTask, setNewTask] = useState(""); // stores new task input
  const [myTasks, setMyTasks] = useState([]); // pending tasks
  const [completedTasks, setCompletedTasks] = useState([]); // completed tasks
  const [loading, setLoading] = useState(false);

  // Fetch tasks from mock API
  function fetchTasks() {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10") // first 10 tasks
      .then((res) => res.json())
      .then((data) => {
        // Separate pending and completed tasks
        const pending = data.filter((t) => !t.completed);
        const completed = data.filter((t) => t.completed);

        setMyTasks(pending.map((t) => ({ id: t.id, name: t.title })));
        setCompletedTasks(completed.map((t) => ({ id: t.id, name: t.title })));
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }

  // Handle input
  function handleInput(e) {
    setNewTask(e.target.value);
  }

  // Add new task 
  function addTask() {
    if (newTask.trim() === "") return;

    const task = { id: Date.now(), name: newTask }; 
    setMyTasks([...myTasks, task]);
    setNewTask("");
  }

  // Delete task
  function deleteTask(task) {
    setMyTasks(myTasks.filter((t) => t.id !== task.id));
    setCompletedTasks(completedTasks.filter((t) => t.id !== task.id));
  }

  // Complete task
  function completeTask(task) {
    setMyTasks(myTasks.filter((t) => t.id !== task.id));
    setCompletedTasks([...completedTasks, task]);
  }

  // Update task
  function updateTask(task, newName) {
    const updatedTask = { ...task, name: newName };
    setMyTasks(myTasks.map((t) => (t.id === task.id ? updatedTask : t)));
    setCompletedTasks(completedTasks.map((t) => (t.id === task.id ? updatedTask : t)));
  }

  return (
    <div className="main-body d-flex justify-content-center align-items-center">
      <div className="todo-list-mainDiv">
        <h1 className="text-center">My To Do List</h1>

        {/* Input Section */}
        <div className="todo-task-input-div">
          <div className="form-floating w-75">
            <input
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Todo task"
              onChange={handleInput}
              value={newTask}
            />
            <label htmlFor="floatingInput">Todo task</label>
          </div>
          <button className="btn btn-primary" onClick={addTask}>
            Add
          </button>
          <button className="btn btn-secondary ms-2" onClick={fetchTasks}>
            {loading ? "Loading..." : "Load Tasks"}
          </button>
        </div>

        {/* Pending Tasks */}
        <h3 className="text-center mt-4">To be completed</h3>
        <ul className="tasks-list">
          {myTasks.map((task) => (
            <TaskItem
              key={task.id}
              taskName={task.name}
              task={task}
              deleteTask={deleteTask}
              completeTask={completeTask}
              updateTask={updateTask}
            />
          ))}
        </ul>

        <hr /><hr /><br />

        {/* Completed Tasks */}
        <h3 className="text-center">Completed Tasks</h3>
        <ul className="tasks-list">
          {completedTasks.map((task) => (
            <TaskItem
              key={task.id}
              taskName={task.name}
              task={task}
              deleteTask={deleteTask}
              completeTask={completeTask}
              updateTask={updateTask}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
