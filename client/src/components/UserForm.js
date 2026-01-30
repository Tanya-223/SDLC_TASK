import React, { useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
  headers: { "x-api-key": "tanya123" }
});

export default function UserForm({ refreshUsers }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/users", { name, email, role });
    setName(""); setEmail(""); setRole("");
    refreshUsers();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>Create User</h3>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Role" value={role} onChange={e => setRole(e.target.value)} required />
      <button type="submit">Add User</button>
    </form>
  );
}
