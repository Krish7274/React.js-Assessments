import profileImg from "../assets/krish.png"; 

export default function Hero({ profile }) {
  const {
    name,
    role,
    location,
    summary,
    socials,
    cta: { primaryText, primaryLink, secondaryText, secondaryLink },
  } = profile;

  const scrollTo = (hash) => {
    const id = hash.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="section hero">
      <div className="hero-grid">

        {/* LEFT SIDE CONTENT */}
        <div className="hero-content">

          <h1 className="hero-title">
            Hi, I’m <span className="grad">{name}</span>
          </h1>

          <p className="hero-subtitle">{role}</p>
          <p className="muted">{location}</p>

          <p className="hero-text">{summary}</p>

          <div className="hero-cta">
            <button className="btn primary" onClick={() => scrollTo(primaryLink)}>
              {primaryText}
            </button>

            <button className="btn ghost" onClick={() => scrollTo(secondaryLink)}>
              {secondaryText}
            </button>
          </div>

          <div className="socials">
            <a href={socials.github}>GitHub</a>
            <a href={socials.linkedin}>LinkedIn</a>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hero-image-box">
          <img
            src={profileImg}
            alt="Profile"
            className="hero-profile-img"
          />
        </div>

      </div>
    </section>
  );
}