import SectionTitle from "./SectionTitle";
import krishImg from "../assets/krish.png"; 

export default function About({ profile }) {
  return (
    <section id="about" className="section">
      <SectionTitle title="About" subtitle="A quick intro about me" />

      <div className="about-grid">
        
        {/* Profile Image */}
        <div className="about-image">
          <div className="profile-pic-wrap">
            <img src={krishImg} alt="Profile" className="profile-pic" />
          </div>
        </div>

        {/* Content */}
        <div className="grid-2">
          
          <div className="card">
            <h3>Who I am</h3>
            <p className="muted">
              {profile.summary} I focus on building fast, user-friendly interfaces and writing clean,
              reusable components.
            </p>
          </div>

          <div className="card">
            <h3>What I do</h3>
            <ul className="list">
              <li>⚡ React UI Development</li>
              <li>📱 Mobile-first responsive layouts</li>
              <li>🧩 Reusable components & props-driven design</li>
              <li>✅ Form validation and UX improvements</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}