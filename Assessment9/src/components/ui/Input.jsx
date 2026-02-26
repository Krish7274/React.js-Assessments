export default function Input({ label, inputRef, ...props }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input ref={inputRef} {...props} />
    </div>
  );
}