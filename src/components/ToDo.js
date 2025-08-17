import React, { useState, useEffect } from "react";
import TodoInput from "./ToDoInput";
import TodoList from "./ToDoList";
import "../App.css";
import { jwtDecode } from "jwt-decode";

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      let token = localStorage.getItem("auth-token");
      if (!token) {
        console.error("Token is required in Client");
        return;
      }

      const decodedToken = jwtDecode(token);
      const userId = decodedToken._id;

      try {
        const response = await fetch(`http://localhost:7000/v1/task/getTasksByUserId?userId=${userId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();

          // Normalize the task data
          const tasks = data.data;
          const normalizedTasks = tasks.map((task) => ({
            text: task.taskName,
            date: task.dueDate,
            priority: task.priority || "Low",
            status: task.status || "Pending",
            completed: task.completed || false,
            taskId: task._id,
          }));

          setTasks(normalizedTasks);
          console.log("Tasks fetched successfully:", normalizedTasks);
        } else {
          const errorData = await response.json();
          console.error("Failed to fetch tasks:", errorData.message);
        }
      } catch (error) {
        console.error("Error during fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  const addTask = (task, dueDate, priority, status) => {
    if (task.trim() === "" || !dueDate) return;
    setTasks([...tasks, { text: task, date: dueDate, priority, status, completed: false }]);
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const deleteTask = async (index) => {
    const taskToDelete = tasks[index];
    let token = localStorage.getItem("auth-token");
    if (!token) {
      console.error("Token is required in Client");
      return;
    }
     

    try {
      const response = await fetch(`http://localhost:7000/v1/task/deleteTask?taskId=${taskToDelete.taskId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `${token}`,
        },
      });

      if (response.ok) {
        setTasks(tasks.filter((_, i) => i !== index));
        console.log("Task deleted successfully");
      } else {
        const errorData = await response.json();
        console.error("Failed to delete task:", errorData.message);
      }
    } catch (error) {
      console.error("Error during deleting task:", error);
    }
  };


  // const changePriority = (index, priority) => {
  //   const updatedTasks = tasks.map((task, i) =>
  //     i === index ? { ...task, priority } : task
  //   );
  //   setTasks(updatedTasks);
  // };

  // const changeStatus = (index, status) => {
  //   const updatedTasks = tasks.map((task, i) =>
  //     i === index ? { ...task, status } : task
  //   );
  //   setTasks(updatedTasks);
  // };

  const changePriority = async (index, priority) => {
    const taskToUpdate = tasks[index];
    let token = localStorage.getItem("auth-token");
    if (!token) {
      console.error("Token is required in Client");
      return;
    }

    const updatedTask = { ...taskToUpdate, priority };

    try {
      const response = await fetch(`http://localhost:7000/v1/task/updateTask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `${token}`,
        },
        body: JSON.stringify({
          taskId: updatedTask.taskId,
          taskName: updatedTask.text,
          dueDate: updatedTask.date,
          priority: updatedTask.priority,
          status: updatedTask.status,
        }),
      });

      if (response.ok) {
        const updatedTasks = tasks.map((task, i) =>
          i === index ? { ...task, priority } : task
        );
        setTasks(updatedTasks);
        console.log("Task priority updated successfully");
      } else {
        const errorData = await response.json();
        console.error("Failed to update task priority:", errorData.message);
      }
    } catch (error) {
      console.error("Error during updating task priority:", error);
    }
  };

  const changeStatus = async (index, status) => {
    const taskToUpdate = tasks[index];
    let token = localStorage.getItem("auth-token");
    if (!token) {
      console.error("Token is required in Client");
      return;
    }

    const updatedTask = { ...taskToUpdate, status };

    try {
      const response = await fetch(`http://localhost:7000/v1/task/updateTask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `${token}`,
        },
        body: JSON.stringify({
          taskId: updatedTask.taskId,
          taskName: updatedTask.text,
          dueDate: updatedTask.date,
          priority: updatedTask.priority,
          status: updatedTask.status,
        }),
      });

      if (response.ok) {
        const updatedTasks = tasks.map((task, i) =>
          i === index ? { ...task, status } : task
        );
        setTasks(updatedTasks);
        console.log("Task status updated successfully");
      } else {
        const errorData = await response.json();
        console.error("Failed to update task status:", errorData.message);
      }
    } catch (error) {
      console.error("Error during updating task status:", error);
    }
  };

  return (
    <div className="todo-container">
      <h2>To-Do List</h2>
      <TodoInput addTask={addTask} />
      <TodoList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        changePriority={changePriority}
        changeStatus={changeStatus}
      />
    </div>
  );
};

export default TodoApp;
   