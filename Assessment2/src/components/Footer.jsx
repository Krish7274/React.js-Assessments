export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div>
          <div className="logo small">ShopLite</div>
          <p className="muted">UI-only e-commerce landing page clone using React.</p>
        </div>

        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Help</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>

        <p className="muted">© {new Date().getFullYear()} ShopLite</p>
      </div>
    </footer>
  );
}