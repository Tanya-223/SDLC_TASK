import React, { useState, useEffect } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  headers: { "x-api-key": "tanya123" }
});

export default function TaskForm({ refreshTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [users, setUsers] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");

  useEffect(() => {
    API.get("/users").then(res => setUsers(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/tasks", { title, description, assignedTo });
    setTitle(""); setDescription(""); setAssignedTo("");
    refreshTasks();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Create Task</h3>
      <input placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />

      <select value={assignedTo} onChange={e => setAssignedTo(e.target.value)} required>
        <option value="">Assign User</option>
        {users.map(user => (
          <option key={user._id} value={user._id}>{user.name}</option>
        ))}
      </select>

      <button type="submit">Add Task</button>
    </form>
  );
}
