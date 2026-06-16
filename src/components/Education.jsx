import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import portfolioData from "../data/portfolioData";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.4"] });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" style={{ background: "var(--bg-secondary)" }} className="edge-glow-top edge-glow-left">
      <div className="mesh-bg"><div className="mesh-blob-4" style={{ bottom: "10%", left: "5%" }} /></div>
      <div className="container" ref={ref} style={{ position: "relative", zIndex: 1 }}>
        <motion.h2
          className={`section-heading${inView ? " revealed" : ""}`}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        >
          <span className="heading-inner">Education</span>
        </motion.h2>

        {/* Center timeline */}
        <div style={{ position: "relative", maxWidth: 860, margin: "0 auto" }}>

          {/* The glowing center line */}
          <motion.div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              top: 8,
              bottom: 8,
              width: 2,
              background: "linear-gradient(180deg, var(--accent), rgba(0,255,178,0.3))",
              boxShadow: "0 0 12px rgba(0,255,178,0.5), 0 0 28px rgba(0,255,178,0.18)",
              transformOrigin: "top",
              scaleY: lineScaleY,
            }}
          />

          {portfolioData.education.map((edu, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: isLeft ? -50 : 50, filter: "blur(4px)" }}
                animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: "flex",
                  justifyContent: isLeft ? "flex-end" : "flex-start",
                  paddingLeft: isLeft ? 0 : "calc(50% + 28px)",
                  paddingRight: isLeft ? "calc(50% + 28px)" : 0,
                  marginBottom: i < portfolioData.education.length - 1 ? 48 : 0,
                  position: "relative",
                }}
              >
                {/* Center dot */}
                <motion.div
                  whileHover={{ scale: 1.6, boxShadow: "0 0 24px var(--accent)" }}
                  animate={{
                    boxShadow: [
                      "0 0 6px rgba(0,255,178,0.5)",
                      "0 0 16px rgba(0,255,178,0.9)",
                      "0 0 6px rgba(0,255,178,0.5)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: 18,
                    transform: "translateX(-50%)",
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    border: "3px solid var(--bg-secondary)",
                    zIndex: 2,
                    cursor: "default",
                  }}
                />

                {/* Horizontal connector line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.2, duration: 0.4 }}
                  style={{
                    position: "absolute",
                    top: 24,
                    left: isLeft ? "calc(50% + 7px)" : "calc(50% + 7px)",
                    right: isLeft ? "calc(50% + 7px)" : undefined,
                    width: isLeft ? undefined : 21,
                    height: 1,
                    background: "linear-gradient(90deg, rgba(0,255,178,0.4), transparent)",
                    transformOrigin: isLeft ? "right" : "left",
                    ...(isLeft ? {
                      right: "calc(50% + 7px)",
                      left: undefined,
                      width: 21,
                      background: "linear-gradient(270deg, rgba(0,255,178,0.4), transparent)",
                      transformOrigin: "left",
                    } : {}),
                  }}
                />

                {/* Card */}
                <motion.div
                  whileHover={{
                    borderColor: "var(--accent)",
                    boxShadow: "var(--shadow-accent), inset 0 0 30px rgba(0,255,178,0.02)",
                    y: -3,
                  }}
                  transition={{ duration: 0.25 }}
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "14px",
                    padding: "20px 24px",
                    maxWidth: 340,
                    width: "100%",
                    transition: "all 0.25s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.92rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: 5 }}>{edu.degree}</h3>
                      <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)" }}>{edu.institute}</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "var(--text-secondary)" }}>{edu.year}</span>
                      <motion.span
                        animate={{ opacity: edu.status === "Pursuing" ? [0.7, 1, 0.7] : 1 }}
                        transition={{ duration: 1.5, repeat: edu.status === "Pursuing" ? Infinity : 0 }}
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.62rem",
                          color: edu.status === "Pursuing" ? "var(--accent-secondary)" : "var(--accent)",
                          border: `1px solid ${edu.status === "Pursuing" ? "var(--accent-secondary)" : "var(--accent)"}`,
                          borderRadius: "100px",
                          padding: "2px 10px",
                          letterSpacing: "0.09em",
                        }}
                      >
                        {edu.status.toUpperCase()}
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #education .container > div > div {
            padding-left: 36px !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
          }
          #education .container > div > div > div:last-child {
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
