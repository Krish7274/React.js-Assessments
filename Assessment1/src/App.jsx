import { useEffect, useMemo, useState } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import { portfolioData } from "./data/portfolioData";

export default function App() {
  const [theme, setTheme] = useState("dark"); // state management
  const [activeSection, setActiveSection] = useState("home");

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  // Apply theme to <html> for CSS variables
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Observe sections to highlight active nav item
  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "contact"];
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { root: null, threshold: [0.2, 0.4, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const { profile, skills, projects } = useMemo(() => portfolioData, []);

  return (
    <>
      <Navbar
        name={profile.name} // props usage
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <main className="container">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact emailTo={profile.email} />
      </main>

      <Footer name={profile.name} />
    </>
  );
}