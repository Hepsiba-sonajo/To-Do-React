import React from "react";

const TodoList = ({ tasks, toggleTask, deleteTask, changePriority, changeStatus }) => {

  
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index} className={task.completed ? "completed" : ""}>
          <div>
            <span onClick={() => toggleTask(index)}>{task.text}</span>
            <span className="text-gray-500 text-sm">
              {task.date ? new Date(task.date).toDateString() : ""}
            </span>
          </div>
          <div>
            <select
              value={task.priority}
              onChange={(e) => changePriority(index, e.target.value)}
              className="button-style"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <select
              value={task.status}
              onChange={(e) => changeStatus(index, e.target.value)}
              className="button-style"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            <button className="delete" onClick={() => deleteTask(index)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
