import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import portfolioData from "../data/portfolioData";

const SCRAMBLE = "!@#$%^&*<>?[]{}~0123456789ABCDEF";

const terminalLines = [
  `> whoami: ${portfolioData.name}`,
  `> location: ${portfolioData.location}`,
  `> degree: BCA — 2026`,
  `> status: Open to Work ✅`,
  `> hobbies: [${portfolioData.hobbies.map(h=>`"${h}"`).join(", ")}]`,
  `> languages: [${portfolioData.languages.map(l=>`"${l}"`).join(", ")}]`,
];

function Terminal() {
  const [lines, setLines] = useState([]);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalLines.length) {
        setLines(prev => [...prev, terminalLines[i]]);
        i++;
      } else clearInterval(interval);
    }, 320);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div ref={ref} style={{
      background: "#050505",
      border: "1px solid var(--border)",
      borderRadius: "14px",
      overflow: "hidden",
      boxShadow: "0 0 40px rgba(0,255,178,0.07), 0 8px 32px rgba(0,0,0,0.35)",
    }}>
      {/* Header bar */}
      <div style={{
        background: "#0c0c0c",
        padding: "10px 16px",
        display: "flex", alignItems: "center", gap: 8,
        borderBottom: "1px solid var(--border)",
      }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => (
          <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "block" }} />
        ))}
        <span style={{ color: "var(--text-secondary)", fontSize: "0.7rem", marginLeft: 8, fontFamily: "'JetBrains Mono', monospace" }}>
          satish@portfolio:~$
        </span>
        {/* Subtle live indicator */}
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#28c840", display: "block" }}
        />
      </div>
      {/* Body */}
      <div style={{ padding: "22px 20px", minHeight: 220 }}>
        {lines.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              color: "var(--accent)",
              marginBottom: 10,
              lineHeight: 1.65,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.8rem",
            }}
          >
            {/* Key in dim color, value in accent */}
            {typeof line === "string"&&line.includes(":") ? (
              <>
                <span style={{ color: "rgba(0,255,178,0.45)" }}>{line.split(":")[0]}:</span>
                <span>{line.slice(line.indexOf(":") + 1)}</span>
              </>
            ) : line}
          </motion.p>
        ))}
        {lines.length < terminalLines.length && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.7, repeat: Infinity }}
            style={{ color: "var(--accent)", fontFamily: "monospace" }}
          >█</motion.span>
        )}
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="edge-glow-top">
      <div className="mesh-bg"><div className="mesh-blob-3" style={{ top: "30%", left: "50%" }} /></div>
      <div className="container" ref={ref} style={{ position: "relative", zIndex: 1 }}>
        <motion.h2
          className={`section-heading${inView ? " revealed" : ""}`}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          <span className="heading-inner">About</span>
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start" }} className="about-grid">
          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -32, rotateX: 4 }}
            animate={inView ? { opacity: 1, x: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <Terminal />
          </motion.div>

          {/* Bio + soft skills */}
          <motion.div
            initial={{ opacity: 0, x: 32, rotateX: 4 }}
            animate={inView ? { opacity: 1, x: 0, rotateX: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.85rem",
              color: "var(--accent)",
              marginBottom: 14,
              letterSpacing: "0.08em",
            }}>// bio</h3>
            <p style={{
              color: "var(--text-secondary)",
              lineHeight: 1.85,
              marginBottom: 36,
              fontSize: "0.95rem",
            }}>{portfolioData.bio}</p>

            <h3 style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.72rem",
              color: "var(--text-secondary)",
              marginBottom: 16,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}>// soft_skills</h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {portfolioData.softSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.09, type: "spring", stiffness: 260 }}
                  whileHover={{
                    borderColor: "var(--accent)",
                    color: "var(--text-primary)",
                    boxShadow: "var(--shadow-accent)",
                    scale: 1.05,
                  }}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.68rem",
                    color: "var(--accent)",
                    border: "1px solid rgba(0,255,178,0.25)",
                    borderRadius: "100px",
                    padding: "5px 14px",
                    letterSpacing: "0.07em",
                    background: "rgba(0,255,178,0.03)",
                    cursor: "default",
                    transition: "all 0.25s ease",
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
