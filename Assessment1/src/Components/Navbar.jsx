import { useEffect, useState } from "react";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ name, theme, onToggleTheme, activeSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const handleNavClick = (id) => {
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 900) setIsMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="nav-wrap">
      <nav className="nav container nav-inner">
        <div className="brand" role="button" tabIndex={0} onClick={() => handleNavClick("home")}>
          <span className="brand-dot" />
          <span className="brand-text">{name}</span>
        </div>

        <div className="nav-actions">
          <button className="btn icon-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          <button className="btn icon-btn burger" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        <ul className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`nav-link ${activeSection === id ? "active" : ""}`}
                onClick={() => handleNavClick(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}