import { useMemo, useState } from "react";
import SectionTitle from "./SectionTitle";

const isEmailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);

export default function Contact({ emailTo }) {
  const initial = useMemo(() => ({ name: "", email: "", message: "" }), []);
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target; // destructuring
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    else if (!isEmailValid(form.email)) nextErrors.email = "Enter a valid email";
    if (!form.message.trim()) nextErrors.message = "Message is required";
    else if (form.message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("");

    if (!validate()) return;

    // Demo submission (no backend needed)
    setStatus("✅ Message validated! (Demo) You can connect EmailJS / backend later.");
    setForm(initial);
    setErrors({});
  };

  return (
    <section id="contact" className="section">
      <SectionTitle title="Contact" subtitle="Send a message (with validation)" />

      <div className="grid-2">
        <div className="card">
          <h3>Let’s work together</h3>
          <p className="muted">
            You can contact me using this form. Validation checks Name, Email, and Message.
          </p>
          <p className="muted">
            Email: <span className="grad">{emailTo}</span>
          </p>
        </div>

        <form className="card form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
            {errors.name ? <span className="error">{errors.name}</span> : null}
          </label>

          <label>
            Email
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email ? <span className="error">{errors.email}</span> : null}
          </label>

          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows={5}
            />
            {errors.message ? <span className="error">{errors.message}</span> : null}
          </label>

          <button className="btn primary" type="submit">
            Send Message
          </button>

          {status ? <p className="status">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}