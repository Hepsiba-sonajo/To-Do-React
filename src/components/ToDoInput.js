import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { jwtDecode } from "jwt-decode";

const TodoInput = ({ addTask }) => {
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Pending");
  const [message, setMessage] = useState("");

  const handleAddTask = async () => {
    let token = localStorage.getItem("auth-token");

    if (!token) {
      setMessage("Token is required in Client");
      return;
    }

    const decodedToken = jwtDecode(token);
    const userId = decodedToken._id;

    const taskData = {
      taskName: taskName,
      dueDate: dueDate,
      priority,
      status,
      userId,  // Include userId in the task data
    };

    try {
      const response = await fetch("http://localhost:7000/v1/task/createTask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `${token}`,
        },
        body: JSON.stringify(taskData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Task created successfully:", data.message);
        setMessage(`Task created successfully: ${data.message}`);
        // Add to local state
        addTask(taskName, dueDate, priority, status);
        // Reset
        setTaskName("");
        setDueDate(null);
        setPriority("Low");
        setStatus("Pending");
      } else {
        const errorData = await response.json();
        console.error("Task creation failed:", errorData.message);
        setMessage(`Task creation failed: ${errorData.message}`);
      }
    } catch (error) {
      console.error("Error during task creation:", error);
      setMessage(`Error during task creation: ${error.message}`);
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Add a new task"
      />
      <DatePicker
        selected={dueDate}
        onChange={(date) => setDueDate(date)}
        className="border p-2 w-full mb-2"
        placeholderText="Select Due Date"
      />
      
      <button onClick={handleAddTask}>Add</button>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default TodoInput;
