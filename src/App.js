import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const API = "http://65.0.7.85:8000/users/";//yha public ip:8000

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addUser = async () => {
    await axios.post(API, {
      name: form.name,
      email: form.email,
      age: Number(form.age)
    });
    setForm({ name: "", email: "", age: "" });
    fetchUsers();
  };

  const deleteUser = async (id) => {
    await axios.delete(API + id + "/");
    fetchUsers();
  };

  const startEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      age: user.age
    });
    setEditingId(user.id);
  };

  const updateUser = async () => {
    await axios.put(API + editingId + "/", {
      name: form.name,
      email: form.email,
      age: Number(form.age)
    });
    setEditingId(null);
    setForm({ name: "", email: "", age: "" });
    fetchUsers();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User CRUD App</h2>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />

      {editingId ? (
        <button onClick={updateUser}>Update User</button>
      ) : (
        <button onClick={addUser}>Add User</button>
      )}

      <hr />

      {users.map((user) => (
        <div key={user.id} style={{ marginBottom: "10px" }}>
          {user.name} | {user.email} | {user.age}
          <button onClick={() => startEdit(user)}>Edit</button>
          <button onClick={() => deleteUser(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;