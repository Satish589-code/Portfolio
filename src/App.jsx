import { ThemeProvider } from "./context/ThemeContext";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import MusicPlayer from "./components/MusicPlayer";

function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "36px 28px",
      textAlign: "center",
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: "0.7rem",
      color: "var(--text-secondary)",
      letterSpacing: "0.07em",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ marginBottom: 12, color: "rgba(0,255,178,0.15)", letterSpacing: "0.02em", fontSize: "0.6rem" }}>
        {"━".repeat(60)}
      </div>
      <span style={{ color: "var(--accent)", opacity: 0.7 }}>©</span> 2026 Satish Prajapati
      <span style={{ color: "var(--text-secondary)", margin: "0 12px" }}>—</span>
      Built with code &amp; caffeine ☕
    </footer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      {/* Noise grain overlay */}
      <div className="noise-overlay" />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <MusicPlayer />
    </ThemeProvider>
  );
}
