import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./TaskForm";
import UserForm from "./UserForm";

const API = axios.create({
  baseURL: "http://localhost:5000",
  headers: { "x-api-key": "tanya123" }
});

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchTasks = () => {
    API.get("/tasks").then(res => setTasks(res.data));
  };

  const fetchUsers = () => {
    API.get("/users").then(res => setUsers(res.data));
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const updatePhase = (id, phase) => {
    API.put(`/tasks/${id}`, { currentPhase: phase })
      .then(() => fetchTasks());
  };

  const phases = ["Backlog", "In Progress", "Testing", "Done"];

  return (
    <div>
      <UserForm refreshUsers={fetchUsers} />
      <TaskForm refreshTasks={fetchTasks} />

      <div style={{ display: "flex", gap: "20px" }}>
        {phases.map(phase => (
          <div key={phase}>
            <h2>{phase}</h2>
            {tasks.filter(t => t.currentPhase === phase).map(task => (
              <div key={task._id} style={{ border: "1px solid black", padding: "5px", margin: "5px" }}>
                <p><b>{task.title}</b></p>
                <p>{task.description}</p>
                <p><b>Assigned To:</b> {task.assignedTo?.name || "Unassigned"}</p>

                <details>
                  <summary>View History</summary>
                  <ul>
                    {task.history.map((h, index) => (
                      <li key={index}>
                        Phase: {h.phase} | Date: {new Date(h.updatedAt).toLocaleString()}
                      </li>
                    ))}
                  </ul>
                </details>

                <button onClick={() => updatePhase(task._id, "In Progress")}>In Progress</button>
                <button onClick={() => updatePhase(task._id, "Testing")}>Testing</button>
                <button onClick={() => updatePhase(task._id, "Done")}>Done</button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
