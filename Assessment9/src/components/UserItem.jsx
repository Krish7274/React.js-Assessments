import Button from "./ui/Button";

export default function UserItem({ user, onEdit, onDelete }) {
  return (
    <div className="item">
      <div className="avatar">{user.name.slice(0, 1).toUpperCase()}</div>

      <div className="info">
        <h3>{user.name}</h3>
        <p className="muted">{user.email}</p>
        <span className="pill">{user.role}</span>
        {user.notes && <p className="notes">“{user.notes}”</p>}
      </div>

      <div className="item-actions">
        <Button variant="primary" onClick={() => onEdit(user)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(user.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
}