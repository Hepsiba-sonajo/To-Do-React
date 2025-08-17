import { useReducer, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

const taskReducer = (state, action) => {
  switch (action.type) {
    case "SET_TASKS":
      return action.payload;
    case "ADD_TASK":
      return [...state, action.payload];
    case "TOGGLE_TASK":
      return state.map((task, i) =>
        i === action.index ? { ...task, completed: !task.completed } : task
      );
    case "DELETE_TASK":
      return state.filter((_, i) => i !== action.index);
    case "UPDATE_TASK":
      return state.map((task, i) =>
        i === action.index ? { ...task, ...action.payload } : task
      );
    default:
      return state;
  }
};

const useTasks = () => {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  useEffect(() => {
    const fetchTasks = async () => {
      let token = localStorage.getItem("auth-token");
      if (!token) return;

      const decodedToken = jwtDecode(token);
      const userId = decodedToken._id;

      try {
        const response = await fetch(`http://localhost:7000/v1/task/getTasksByUserId?userId=${userId}`, {
          method: "GET",
          headers: { "Authorization": `${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          const normalizedTasks = data.data.map(task => ({
            text: task.taskName,
            date: task.dueDate,
            priority: task.priority || "Low",
            status: task.status || "Pending",
            completed: task.completed || false,
            taskId: task._id,
          }));
          dispatch({ type: "SET_TASKS", payload: normalizedTasks });
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  return { tasks, dispatch };
};

export default useTasks;

import React from "react";
import useTasks from "./useTasks";
// import TodoInput from "./TodoInput";
// import TodoList from "./TodoList";

const TodoApp = () => {
  const { tasks, dispatch } = useTasks();

  const addTask = (task, dueDate, priority, status) => {
    if (task.trim() === "" || !dueDate) return;
    dispatch({ type: "ADD_TASK", payload: { text: task, date: dueDate, priority, status, completed: false } });
  };

  const toggleTask = (index) => dispatch({ type: "TOGGLE_TASK", index });

  const deleteTask = async (index) => {
    const taskToDelete = tasks[index];
    let token = localStorage.getItem("auth-token");
    if (!token) return;

    try {
      const response = await fetch(`http://localhost:7000/v1/task/deleteTask?taskId=${taskToDelete.taskId}`, {
        method: "DELETE",
        headers: { "Authorization": `${token}` },
      });

      if (response.ok) {
        dispatch({ type: "DELETE_TASK", index });
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const updateTask = async (index, updates) => {
    const taskToUpdate = tasks[index];
    let token = localStorage.getItem("auth-token");
    if (!token) return;

    try {
      const response = await fetch("http://localhost:7000/v1/task/updateTask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `${token}`,
        },
        body: JSON.stringify({ ...taskToUpdate, ...updates }),
      });

      if (response.ok) {
        dispatch({ type: "UPDATE_TASK", index, payload: updates });
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div className="todo-container">
      <h2>To-Do List</h2>
      <TodoInput addTask={addTask} />
      <TodoList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} updateTask={updateTask} />
    </div>
  );
};

// export default TodoApp;

import React from "react";

const TodoList = ({ tasks, toggleTask, deleteTask, updateTask }) => {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index} className={task.completed ? "completed" : ""}>
          <div>
            <span onClick={() => toggleTask(index)}>{task.text}</span>
            <span className="text-gray-500 text-sm">{task.date ? new Date(task.date).toDateString() : ""}</span>
          </div>
          <div>
            <select value={task.priority} onChange={(e) => updateTask(index, { priority: e.target.value })}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <select value={task.status} onChange={(e) => updateTask(index, { status: e.target.value })}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

// export default TodoList;
