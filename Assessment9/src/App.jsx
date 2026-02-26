import { useEffect, useMemo, useRef, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

const STORAGE_KEY = "crud_users_v1";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // useRef: focus the name input when editing starts
  const nameFocusRef = useRef(null);

  // useEffect: initial data load (mount)
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setUsers(parsed);
      } catch {
        setUsers([]);
      }
    } else {
      // initial dummy data
      setUsers([
        { id: 1, name: "Krish Patel", email: "krish@email.com", role: "Developer", notes: "React + UI" },
        { id: 2, name: "Rahul Sharma", email: "rahul@email.com", role: "Tester", notes: "QA & Reports" },
      ]);
    }
  }, []);

  // useEffect: save whenever users changes (update lifecycle)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Create
  const addUser = (user) => {
    setUsers((prev) => [{ ...user, id: Date.now() }, ...prev]);
  };

  // Update
  const updateUser = (updated) => {
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    setEditingUser(null);
  };

  // Delete
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (editingUser?.id === id) setEditingUser(null);
  };

  // Edit start
  const startEdit = (user) => {
    setEditingUser(user);
    // focus name input a little later (after render)
    setTimeout(() => nameFocusRef.current?.focus(), 0);
  };

  const cancelEdit = () => setEditingUser(null);

  const stats = useMemo(() => {
    return {
      total: users.length,
      roles: new Set(users.map((u) => u.role)).size,
    };
  }, [users]);

  return (
    <div className="app">
      <header className="top">
        <div className="container head-row">
          <div>
            <h1 className="title">
              CRUD<span className="grad">Manager</span>
            </h1>
            <p className="subtitle">Assessment 9 — React Hooks (useState, useEffect, useRef)</p>
          </div>

          <div className="stats">
            <div className="stat">
              <p className="k">Total Users</p>
              <p className="v">{stats.total}</p>
            </div>
            <div className="stat">
              <p className="k">Roles</p>
              <p className="v">{stats.roles}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container main-grid">
        <UserForm
          onAdd={addUser}
          onUpdate={updateUser}
          editingUser={editingUser}
          onCancelEdit={cancelEdit}
          nameFocusRef={nameFocusRef}
        />

        <UserList users={users} onEdit={startEdit} onDelete={deleteUser} />
      </main>

      <footer className="footer">
        <div className="container">
          <p>Brown & White Theme • Data saved in LocalStorage</p>
        </div>
      </footer>
    </div>
  );
}