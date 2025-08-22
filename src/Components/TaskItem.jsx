import { useState } from "react";

export default function TaskItem({ task, deleteTask, completeTask, updateTask, isCompleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task.name);

  return (
    <li className="task-item d-flex justify-content-between align-items-center mb-2">
      {isEditing ? (
        <>
          <input 
            type="text" 
            value={editedTask} 
            onChange={(e) => setEditedTask(e.target.value)} 
          />
          <div className="task-buttons ms-2">
            <button 
              className="btn btn-success btn-sm me-1" 
              onClick={() => {
                if (editedTask.trim() !== "") {
                  updateTask(task, editedTask);
                  setIsEditing(false);
                }
              }}
            >
              Save
            </button>
            <button 
              className="btn btn-secondary btn-sm" 
              onClick={() => {
                setEditedTask(task.name);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <span className={`task-text ${task.completed ? "text-decoration-line-through" : ""}`}>
            {task.name}
          </span>
          <div className="task-buttons ms-2">
            {!task.completed && (
              <>
                <button 
                  className="btn btn-warning btn-sm me-1" 
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-success btn-sm me-1" 
                  onClick={() => completeTask(task)}
                >
                  Completed
                </button>
              </>
            )}
            <button 
              className="btn btn-danger btn-sm" 
              onClick={() => deleteTask(task)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
