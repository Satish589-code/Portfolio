import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import portfolioData from "../data/portfolioData";

function ProjectCard({ project, index, inView, scrollRef }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0,1], index % 2 === 0 ? [30, -20] : [-20, 30]);

  return (
    <motion.div style={{ y }}>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 40, rotateX: 6 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
        transition={{ delay: index * 0.18, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderLeft: `3px solid ${project.accentColor}`,
          borderRadius: "16px",
          padding: "28px",
          position: "relative",
          overflow: "hidden",
          transform: hovered ? "translateY(-8px)" : "translateY(0)",
          boxShadow: hovered ? `0 20px 60px rgba(0,255,178,0.1), 0 0 0 1px rgba(0,255,178,0.1)` : "none",
          transition: "transform 0.35s ease, box-shadow 0.35s ease",
          cursor: "default",
        }}
      >
        {/* Scanline on hover */}
        {hovered && (
          <motion.div
            initial={{ top: "-4px", opacity: 0.7 }}
            animate={{ top: "110%", opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ position: "absolute", left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)`, pointerEvents: "none", boxShadow: `0 0 8px ${project.accentColor}` }}
          />
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
          <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>{project.title}</h3>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "var(--text-secondary)" }}>{project.year}</span>
        </div>

        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.76rem", color: project.accentColor, marginBottom: 16, letterSpacing: "0.04em" }}>{project.subtitle}</p>

        <AnimatePresence>
          {hovered && (
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.28 }}
              style={{ color: "var(--text-secondary)", fontSize: "0.87rem", lineHeight: 1.75, marginBottom: 20 }}>
              {project.description}
            </motion.p>
          )}
        </AnimatePresence>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 20 }}>
          {project.tech.map(t => (
            <span key={t} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", color: "var(--accent)", border: "1px solid rgba(0,255,178,0.2)", borderRadius: "100px", padding: "3px 10px", background: "rgba(0,255,178,0.05)", letterSpacing: "0.05em" }}>{t}</span>
          ))}
        </div>

        <div className="project-actions" style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            aria-label={`Open ${project.title} on GitHub`}
            style={{
              width: 42,
              height: 42,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-secondary)",
              fontSize: "1.05rem",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.02)",
              transition: "color 0.2s ease, border-color 0.2s ease, transform 0.2s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "var(--accent)";
              e.currentTarget.style.borderColor = "rgba(0,255,178,0.45)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "var(--text-secondary)";
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <FiGithub />
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            title="Live"
            aria-label={`Open live project for ${project.title}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "9px 13px",
              borderRadius: "12px",
              border: `1px solid ${project.accentColor}`,
              background: `linear-gradient(135deg, ${project.accentColor}, var(--accent))`,
              color: "#04110d",
              textDecoration: "none",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.66rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              boxShadow: `0 10px 24px ${project.accentColor}33`,
              transition: "transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px) scale(1.01)";
              e.currentTarget.style.boxShadow = `0 14px 30px ${project.accentColor}55`;
              e.currentTarget.style.filter = "brightness(1.05)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = `0 10px 24px ${project.accentColor}33`;
              e.currentTarget.style.filter = "brightness(1)";
            }}
          >
            <FiExternalLink style={{ fontSize: "0.95rem" }} />
            PROJECT
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="edge-glow-top">
      <div className="mesh-bg"><div className="mesh-blob-3" style={{ top: "20%", right: "10%" }} /><div className="mesh-blob-4" /></div>
      <div className="container" ref={ref} style={{ position: "relative", zIndex: 1 }}>
        <motion.h2
          className={`section-heading${inView ? " revealed" : ""}`}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        >
          <span className="heading-inner">Projects</span>
        </motion.h2>

        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {portfolioData.projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} inView={inView} scrollRef={ref} />
          ))}
          <motion.div
            initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: portfolioData.projects.length * 0.18 + 0.1 }}
            style={{ border: "1px dashed var(--border)", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, minHeight: 200, color: "var(--text-secondary)", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", textAlign: "center" }}
          >
            <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} style={{ fontSize: "1.5rem" }}>⌛</motion.span>
            <span>More projects coming soon...</span>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
          .project-actions {
            gap: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
