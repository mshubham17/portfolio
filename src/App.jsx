import { useCallback, useState } from "react";
import { Header } from "@/components/Header";
import { Cursor } from "@/components/Cursor";
import { Sky } from "@/components/Sky";
import { Altitude } from "@/components/Altitude";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { WorkLog } from "@/sections/WorkLog";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { useReveal } from "@/lib/hooks";

const THEME_COLOR = { dark: "#0f0e0c", light: "#f6f3ed" };

export default function App() {
  const [theme, setTheme] = useState(() => (document.documentElement.classList.contains("light") ? "light" : "dark"));
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("light", next === "light");
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", THEME_COLOR[next]));
      try { localStorage.setItem("theme", next); } catch { return next; }
      return next;
    });
  }, []);

  useReveal();

  return (
    <>
      {theme === "dark" && <Sky />}
      <Altitude />
      <Cursor />
      <div className="relative z-10">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main id="main">
          <Hero />
          <About />
          <Projects />
          <WorkLog />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
