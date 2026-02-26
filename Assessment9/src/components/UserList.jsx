import UserItem from "./UserItem";

export default function UserList({ users, onEdit, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h2>Users</h2>
        <p className="muted">Edit, delete, and manage users</p>
      </div>

      {users.length === 0 ? (
        <p className="empty">No users found.</p>
      ) : (
        <div className="list">
          {users.map((u) => (
            <UserItem key={u.id} user={u} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </section>
  );
}