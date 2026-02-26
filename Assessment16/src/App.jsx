import React, { useCallback, useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import FeatureGrid from "./components/FeatureGrid.jsx";
import Footer from "./components/Footer.jsx";
import { features as featuresData } from "./data/features.js";

export default function App() {
  const [activeTag, setActiveTag] = useState("All");

  // ✅ useMemo avoids recomputing filtered list unnecessarily
  const filtered = useMemo(() => {
    if (activeTag === "All") return featuresData;
    return featuresData.filter((f) => f.tag === activeTag);
  }, [activeTag]);

  // ✅ useCallback prevents handler recreation
  const onSelectTag = useCallback((tag) => {
    setActiveTag(tag);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar activeTag={activeTag} onSelectTag={onSelectTag} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <FeatureGrid items={filtered} activeTag={activeTag} onSelectTag={onSelectTag} />
      </main>

      <Footer />
    </div>
  );
}