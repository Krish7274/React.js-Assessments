import { useState } from "react";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";

export default function Projects({ projects }) {
  const [toast, setToast] = useState(""); // state interaction

  const handleQuickView = (title) => {
    setToast(`Opened: ${title}`);
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => setToast(""), 2000);
  };

  return (
    <section id="projects" className="section">
      <SectionTitle title="Projects" subtitle="Minimum 2 projects as required" />

      <div className="grid-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={handleQuickView} />
        ))}
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </section>
  );
}