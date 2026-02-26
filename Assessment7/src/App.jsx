import { useState } from "react";
import UserCard from "./components/UserCard";

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Krish Patel", email: "krish@email.com", active: true },
    { id: 2, name: "Yash Patel", email: "yash@email.com", active: false },
    { id: 3, name: "Dhruv Tandel", email: "dhruv@email.com", active: true },
     { id: 4, name: "Aryan Patel", email: "aryan@email.com", active: false },
    { id: 5, name: "Taksh Barot", email: "taksh@email.com", active: true },
  ]);

  // Toggle status
  const toggleStatus = (id) => {
    setUsers(
      users.map((u) =>
        u.id === id ? { ...u, active: !u.active } : u
      )
    );
  };

  // Remove user
  const removeUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="app">

      <div className="container">

        <h1>User List App</h1>
        <p className="subtitle">Assessment 7 - ReactJS</p>

        {/* Conditional Rendering */}
        {users.length === 0 ? (
          <p className="empty">No users available</p>
        ) : (
          <div className="user-grid">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                toggleStatus={toggleStatus}
                removeUser={removeUser}
              />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}