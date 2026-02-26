export default function Footer({ name }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="muted">© {new Date().getFullYear()} {name}. All rights reserved.</p>
        <a className="link" href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}