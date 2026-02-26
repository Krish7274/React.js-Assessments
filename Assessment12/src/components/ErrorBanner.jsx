export default function ErrorBanner({ message }) {
  return (
    <div className="state card error">
      <p className="err-title">⚠️ {message}</p>
      <p className="muted">Check internet and .env API URL</p>
    </div>
  );
}