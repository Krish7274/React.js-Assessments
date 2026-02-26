export const portfolioData = {
  profile: {
    name: "Krish Patel",
    role: "Frontend Developer (React)",
    location: "Navsari, India",
    summary:
      "I build responsive, accessible web apps using React, modern CSS, and clean UI principles.",
    email: "ptlkrish27@gmail.com",
    socials: {
      github: "https://github.com/",
      linkedin: "https://www.linkedin.com/",
      portfolio: "#home",
    },
    cta: {
      primaryText: "View Projects",
      primaryLink: "#projects",
      secondaryText: "Contact Me",
      secondaryLink: "#contact",
    },
  },

  skills: [
    { name: "React", level: "Advanced" },
    { name: "JavaScript (ES6+)", level: "Advanced" },
    { name: "HTML5", level: "Advanced" },
    { name: "CSS3 / Flexbox / Grid", level: "Advanced" },
    { name: "Responsive Design", level: "Advanced" },
    { name: "Git & GitHub", level: "Intermediate" },
    { name: "REST APIs", level: "Intermediate" },
  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Landing Page",
      description:
        "Responsive landing page with product sections, CTA buttons, and modern layout using flex/grid.",
      tech: ["React", "CSS", "Flexbox", "Grid"],
      live: "https://example.com",
      code: "https://github.com/",
    },
    {
      id: 2,
      title: "Accident Tracking App UI",
      description:
        "UI prototype for accident detection dashboard with status cards and clean responsive layout.",
      tech: ["React", "CSS", "ES6"],
      live: "https://example.com",
      code: "https://github.com/",
    },
  ],
};