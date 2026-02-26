export default function UserCard({ user, toggleStatus, removeUser }) {
  return (
    <div className={`card ${user.active ? "active" : "inactive"}`}>

      <h2>{user.name}</h2>
      <p className="email">{user.email}</p>

      <p className="status">
        Status: {user.active ? "Active" : "Inactive"}
      </p>

      <div className="buttons">

        <button
          className="btn toggle"
          onClick={() => toggleStatus(user.id)}
        >
          Toggle
        </button>

        <button
          className="btn remove"
          onClick={() => removeUser(user.id)}
        >
          Remove
        </button>

      </div>

    </div>
  );
}