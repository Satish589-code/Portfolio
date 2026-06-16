import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import portfolioData from "../data/portfolioData";

const SCRAMBLE_CHARS = "!@#$%^&*<>?[]{}0123456789";

function scrambleLabel(el, original) {
  let frame = 0; const total = 10;
  const iv = setInterval(() => {
    frame++;
    const progress = Math.floor((frame / total) * original.length);
    el.textContent = original.split("").map((c, i) => i < progress ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]).join("");
    if (frame >= total) { clearInterval(iv); el.textContent = original; }
  }, 28);
}

function SkillCard({ item, index, inView }) {
  const labelRef = useRef(null);
  const directions = [
    { x: -40, y: 0 },
    { x: 0, y: 40 },
    { x: 40, y: 0 },
  ];
  const dir = directions[Math.floor(index / 5) % 3];

  return (
    <motion.div
      initial={{ opacity: 0, x: dir.x, y: dir.y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.55, type: "spring", stiffness: 200, damping: 18 }}
      onAnimationComplete={() => {
        // brief border pulse after entrance
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--accent)";
        e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,178,0.18), 0 0 40px rgba(0,255,178,0.07)";
        e.currentTarget.style.transform = "translateY(-5px) scale(1.03)";
        e.currentTarget.style.background = "rgba(0,255,178,0.04)";
        if (labelRef.current) scrambleLabel(labelRef.current, item.name);
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.background = "var(--bg-card)";
      }}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "18px 10px 14px",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 9,
        cursor: "default",
        transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s, background 0.3s",
        position: "relative", zIndex: 1,
      }}
    >
      <motion.i
        className={item.devicon}
        whileHover={{ scale: 1.2 }}
        transition={{ type: "spring", stiffness: 300 }}
        style={{ fontSize: "2.4rem", display: "block" }}
      />
      <span
        ref={labelRef}
        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.66rem", color: "var(--text-secondary)", letterSpacing: "0.06em", textAlign: "center" }}
      >
        {item.name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const gridRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Reactive mouse glow on grid
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", (e.clientX - rect.left) + "px");
      el.style.setProperty("--mouse-y", (e.clientY - rect.top) + "px");
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="skills" style={{ background: "var(--bg-secondary)" }} className="edge-glow-top edge-glow-left">
      <div className="mesh-bg"><div className="mesh-blob-3" /><div className="mesh-blob-4" /></div>
      <div className="container" ref={ref} style={{ position: "relative", zIndex: 1 }}>
        <motion.h2
          className={`section-heading${inView ? " revealed" : ""}`}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          <span className="heading-inner">Skills</span>
        </motion.h2>

        <div ref={gridRef} className="skills-grid-container">
          {portfolioData.skills.map((group, gi) => (
            <div key={group.category} style={{ marginBottom: 52 }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: gi * 0.1 }}
                style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}
              >
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", fontWeight: 600, color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                  ◈ {group.category}
                </span>
                <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, var(--accent), transparent)", opacity: 0.3 }} />
              </motion.div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 10 }}>
                {group.items.map((item, i) => (
                  <SkillCard key={item.name} item={item} index={gi * 10 + i} inView={inView} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
