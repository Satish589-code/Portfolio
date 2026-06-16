import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import portfolioData from "../data/portfolioData";

const SCRAMBLE_CHARS = "!@#$%^&*<>?/\\|[]{}~`0123456789ABCDEF";

function scramble(original, progress) {
  return original
    .split("")
    .map((char, i) => {
      if (char === " ") return " ";
      if (i < progress) return char;
      return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    })
    .join("");
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [chromatic, setChromatic] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [nameText, setNameText] = useState(portfolioData.name);
  const scrollRef = useRef(null);
  const imgRef = useRef(null);

  // Typewriter with decode effect
  useEffect(() => {
    const current = portfolioData.roles[roleIndex];
    let i = typing ? 0 : current.length;
    let timeout;

    const tick = () => {
      if (typing) {
        if (i <= current.length) {
          setDisplayed(current.slice(0, i));
          i++;
          timeout = setTimeout(tick, 55);
        } else {
          setChromatic(true);
          timeout = setTimeout(() => {
            setChromatic(false);
            setTyping(false);
          }, 1800);
        }
      } else {
        if (i >= 0) {
          const scr = current
            .split("")
            .map((c, idx) => {
              if (c === " ") return " ";
              if (idx > i) return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
              return c;
            })
            .join("");
          setDisplayed(scr.slice(0, i));
          i--;
          timeout = setTimeout(tick, 28);
        } else {
          setRoleIndex((p) => (p + 1) % portfolioData.roles.length);
          setTyping(true);
        }
      }
    };
    timeout = setTimeout(tick, 120);
    return () => clearTimeout(timeout);
  }, [roleIndex, typing]);

  // Glitch name loop
  useEffect(() => {
    let loopTimeout;
    let frameInterval;

    const trigger = () => {
      setGlitching(true);
      let frame = 0;
      const totalFrames = 20;
      frameInterval = setInterval(() => {
        frame++;
        const progress = Math.floor((frame / totalFrames) * portfolioData.name.length);
        if (frame < totalFrames / 2) {
          setNameText(scramble(portfolioData.name, 0));
        } else {
          setNameText(scramble(portfolioData.name, progress));
        }
        if (frame >= totalFrames) {
          clearInterval(frameInterval);
          setNameText(portfolioData.name);
          setGlitching(false);
        }
      }, 40);
    };

    const loop = () => {
      trigger();
      loopTimeout = setTimeout(loop, 3500 + Math.random() * 2500);
    };
    loopTimeout = setTimeout(loop, 2500);

    return () => {
      clearTimeout(loopTimeout);
      clearInterval(frameInterval);
    };
  }, []);

  // Parallax dot grid
  useEffect(() => {
    const onScroll = () => {
      if (scrollRef.current) scrollRef.current.style.transform = `translateY(${window.scrollY * 0.22}px)`;
      if (imgRef.current) imgRef.current.style.transform = `translateY(${window.scrollY * 0.12}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const letters = portfolioData.name.split("");

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Mesh background blobs ── */}
      <div className="mesh-bg">
        <div className="mesh-blob-3" />
        <div className="mesh-blob-4" />
      </div>

      {/* ── Parallax dot grid ── */}
      <div ref={scrollRef} className="dot-grid" />

      {/* ── Floating shapes ── */}
      <div className="geo-shape geo-shape-1" />
      <div className="geo-shape geo-shape-2" />
      <div className="geo-shape geo-shape-4" />

      {/* ── Avatar glow backdrop ── */}
      <div style={{
        position: "absolute",
        right: "8%",
        bottom: 0,
        width: "46vw",
        maxWidth: 560,
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}>
        {/* Big radial glow behind character */}
        <div style={{
          position: "absolute",
          bottom: "0%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "70%",
          background: "radial-gradient(ellipse at bottom, rgba(0,255,178,0.13) 0%, rgba(0,255,178,0.05) 40%, transparent 70%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        }} />
        {/* Amber side accent glow */}
        <div style={{
          position: "absolute",
          top: "20%",
          right: "0%",
          width: "50%",
          height: "60%",
          background: "radial-gradient(ellipse, rgba(255,184,0,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }} />
        {/* Pink top accent */}
        <div style={{
          position: "absolute",
          top: "5%",
          left: "20%",
          width: "40%",
          height: "30%",
          background: "radial-gradient(ellipse, rgba(255,0,128,0.05) 0%, transparent 70%)",
          filter: "blur(30px)",
          pointerEvents: "none",
        }} />
      </div>

      {/* ── Two-column layout ── */}
      <div className="container hero-layout" style={{ position: "relative", zIndex: 2, display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: 0, width: "100%" }}>

        {/* LEFT — Text content */}
        <div className="hero-copy" style={{ paddingRight: 32 }}>

          {/* Overline tag */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              color: "var(--accent)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ width: 28, height: 1, background: "var(--accent)", display: "inline-block" }} />
            Portfolio 2026
          </motion.div>

          {/* Glitch Name */}
          <div className="hero-name" style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "clamp(2.2rem, 5.5vw, 5rem)",
            fontWeight: 700,
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            marginBottom: 24,
            color: "var(--text-primary)",
            whiteSpace: "nowrap",
            display: "flex",
            flexWrap: "nowrap",
          }}>
            {/* Animate each letter on load */}
            {letters.map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: i * 0.042, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: "inline-block",
                  color: char === " " ? "transparent" : "inherit",
                  // glitch chromatic shift on glitching state
                  textShadow: glitching
                    ? "-2px 0 rgba(0,255,178,0.7), 2px 0 rgba(255,184,0,0.7)"
                    : "none",
                  transition: "text-shadow 0.05s",
                }}
              >
                {char === " " ? "\u00A0" : (glitching ? nameText[i] || char : char)}
              </motion.span>
            ))}
          </div>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className={`typewriter-line${chromatic ? " chromatic" : ""}`}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(0.85rem, 2vw, 1.15rem)",
              color: "var(--accent)",
              marginBottom: 18,
              minHeight: "1.8em",
              transition: "text-shadow 0.3s ease",
            }}
          >
            &gt; {displayed}
            <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.75, repeat: Infinity }} style={{ color: "var(--accent)" }}>|</motion.span>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.55 }}
            style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: 44, maxWidth: 440, lineHeight: 1.75 }}
          >
            Building clean backend logic and scalable systems from Mumbai 🇮🇳
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
          >
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(0,255,178,0.35)" }}
              whileTap={{ scale: 0.96 }}
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              style={{ borderRadius: "100px" }}
            >
              View Projects ↓
            </motion.button>
            <motion.a
              className="btn-outline"
              whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(0,255,178,0.15)" }}
              whileTap={{ scale: 0.96 }}
              href="/resume.pdf"
              download
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", borderRadius: "100px" }}
            >
              Download Resume
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9 }}
            style={{ display: "flex", gap: 36, marginTop: 52 }}
          >
            {[
              { num: "1", label: "Project Shipped" },
              { num: "7+", label: "Technologies" },
              { num: "2026", label: "BCA Graduate" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.5rem", fontWeight: 700, color: "var(--accent)", lineHeight: 1 }}>{num}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", color: "var(--text-secondary)", letterSpacing: "0.1em", marginTop: 4, textTransform: "uppercase" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Avatar image */}
        <div className="hero-visual" style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "flex-end", height: "100vh" }}>

          {/* Vertical accent line behind image */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              right: "28%",
              top: "10%",
              bottom: "0",
              width: 1,
              background: "linear-gradient(180deg, transparent, var(--accent), transparent)",
              opacity: 0.25,
              transformOrigin: "top",
              zIndex: 0,
            }}
          />

          {/* Grid decoration top-right */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{
              position: "absolute",
              top: "12%",
              right: "4%",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.6rem",
              color: "rgba(0,255,178,0.25)",
              lineHeight: 1.8,
              letterSpacing: "0.05em",
              zIndex: 3,
            }}
          >
            {["01 // DEVELOPER", "02 // JAVA", "03 // BACKEND", "04 // MUMBAI"].map((t, i) => (
              <motion.div key={t} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.12 }}>{t}</motion.div>
            ))}
          </motion.div>

          {/* Corner bracket top-left of image area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            style={{
              position: "absolute",
              top: "15%",
              left: "8%",
              width: 28,
              height: 28,
              borderTop: "2px solid var(--accent)",
              borderLeft: "2px solid var(--accent)",
              opacity: 0.5,
              zIndex: 3,
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
            style={{
              position: "absolute",
              bottom: "8%",
              right: "8%",
              width: 28,
              height: 28,
              borderBottom: "2px solid var(--accent-secondary)",
              borderRight: "2px solid var(--accent-secondary)",
              opacity: 0.5,
              zIndex: 3,
            }}
          />

          {/* The avatar image */}
          <motion.div
            className="hero-avatar-wrap"
            ref={imgRef}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "relative",
              zIndex: 2,
              height: "90vh",
              maxHeight: 720,
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            {/* Glow ring under avatar feet */}
            <div style={{
              position: "absolute",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "70%",
              height: 60,
              background: "radial-gradient(ellipse, rgba(0,255,178,0.25) 0%, transparent 70%)",
              filter: "blur(12px)",
              zIndex: 1,
            }} />

            <img
              src="/hero-avatar.png"
              alt="Satish Prajapati"
              style={{
                height: "100%",
                width: "auto",
                objectFit: "contain",
                objectPosition: "bottom",
                position: "relative",
                zIndex: 2,
                // subtle cyan tint filter to match site palette
                filter: "drop-shadow(0 0 30px rgba(0,255,178,0.2)) drop-shadow(0 0 60px rgba(0,255,178,0.08))",
              }}
            />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
            style={{
              position: "absolute",
              bottom: "18%",
              left: "2%",
              background: "rgba(0,0,0,0.7)",
              border: "1px solid var(--accent)",
              backdropFilter: "blur(10px)",
              padding: "10px 16px",
              zIndex: 4,
              boxShadow: "var(--shadow-accent)",
            }}
          >
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "var(--accent)", letterSpacing: "0.1em" }}>STATUS</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", color: "var(--text-primary)", marginTop: 3, display: "flex", alignItems: "center", gap: 6 }}>
              <motion.span
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "inline-block", flexShrink: 0 }}
              />
              Open to Work
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        style={{
          position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
          color: "var(--text-secondary)", fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.6rem", letterSpacing: "0.18em", zIndex: 10,
        }}
      >
        <span>SCROLL</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.3, repeat: Infinity }} style={{ color: "var(--accent)" }}>↓</motion.div>
      </motion.div>

      {/* Mobile styles */}
      <style>{`
        @media (max-width: 768px) {
          #hero {
            min-height: auto !important;
            padding-top: 110px !important;
          }
          #hero .hero-layout {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          #hero .hero-copy {
            padding-right: 0 !important;
          }
          #hero .hero-name {
            white-space: normal !important;
            flex-wrap: wrap !important;
            font-size: clamp(2rem, 12vw, 3.4rem) !important;
          }
          #hero .hero-stats {
            gap: 20px !important;
            flex-wrap: wrap !important;
            margin-top: 36px !important;
          }
          #hero .hero-visual {
            height: auto !important;
            min-height: 340px !important;
          }
          #hero .hero-avatar-wrap {
            height: min(58vh, 420px) !important;
            max-height: 420px !important;
          }
        }
      `}</style>
    </section>
  );
}
