import { useEffect, useRef, useState } from "react";
import Button from "./ui/Button";
import Input from "./ui/Input";

export default function UserForm({
  onAdd,
  onUpdate,
  editingUser,
  onCancelEdit,
  nameFocusRef,
}) {
  // Controlled inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  // Uncontrolled input (notes)
  const notesRef = useRef(null);

  const [error, setError] = useState("");

  // When editing changes, load data into form (useEffect)
  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setRole(editingUser.role);
      if (notesRef.current) notesRef.current.value = editingUser.notes || "";
      setError("");
    } else {
      setName("");
      setEmail("");
      setRole("");
      if (notesRef.current) notesRef.current.value = "";
      setError("");
    }
  }, [editingUser]);

  const validate = () => {
    if (!name.trim()) return "Name is required.";
    if (!email.trim()) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email.";
    if (!role.trim()) return "Role is required.";
    return "";
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    setError("");

    const notes = notesRef.current ? notesRef.current.value : "";

    if (editingUser) {
      onUpdate({ ...editingUser, name, email, role, notes });
    } else {
      onAdd({ name, email, role, notes });
      setName("");
      setEmail("");
      setRole("");
      if (notesRef.current) notesRef.current.value = "";
      nameFocusRef.current?.focus();
    }
  };

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>{editingUser ? "Edit User" : "Add User"}</h2>
        <p className="muted">
          Controlled: Name/Email/Role • Uncontrolled: Notes (useRef)
        </p>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <Input
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Krish Patel"
          inputRef={nameFocusRef}
        />

        <Input
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g., krish@email.com"
        />

        <Input
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g., Developer"
        />

        <div className="field">
          <label>Notes (uncontrolled)</label>
          <textarea ref={notesRef} rows="3" placeholder="Type notes here..." />
        </div>

        {error && <p className="error">⚠️ {error}</p>}

        <div className="actions">
          <Button variant="primary" type="submit">
            {editingUser ? "Update" : "Add"}
          </Button>

          {editingUser ? (
            <Button variant="ghost" type="button" onClick={onCancelEdit}>
              Cancel
            </Button>
          ) : (
            <Button variant="ghost" type="button" onClick={() => nameFocusRef.current?.focus()}>
              Focus Name
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}