import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import ThemeToggle from "./ThemeToggle";
import portfolioData from "../data/portfolioData";

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Contact"];
const SCRAMBLE_CHARS = "!@#$%<>?[]{}0123456789ABCDEF";

function scrambleText(el, original) {
  let frame = 0;
  const total = 12;
  const iv = setInterval(() => {
    frame++;
    const progress = Math.floor((frame / total) * original.length);
    el.textContent = original
      .split("")
      .map((c, i) => (i < progress ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]))
      .join("");
    if (frame >= total) { clearInterval(iv); el.textContent = original; }
  }, 30);
}

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 100);
      setScrolled(y > 30);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = NAV_LINKS.map((link) => {
      const el = document.getElementById(link.toLowerCase());
      if (!el) return null;
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(link); }, { threshold: 0.35 });
      o.observe(el);
      return o;
    });
    return () => obs.forEach((o) => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        animate={{ y: hidden ? -80 : 0 }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 900, height: 64,
          display: "flex", alignItems: "center", padding: "0 28px", justifyContent: "space-between",
          background: scrolled ? "rgba(8,8,8,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(0,255,178,0.06)" : "none",
          transition: "background 0.4s, border 0.4s, box-shadow 0.4s",
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.15rem", fontWeight: 700, color: "var(--accent)", cursor: "none", letterSpacing: "0.06em" }}
        >
          {portfolioData.initials}
          <motion.span animate={{ opacity: [1,0,1] }} transition={{ duration: 1, repeat: Infinity }}>_</motion.span>
        </motion.div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="desktop-nav">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              onMouseEnter={(e) => scrambleText(e.currentTarget.querySelector(".nav-label"), link)}
              style={{
                background: "none", border: "none",
                fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem",
                color: active === link ? "var(--accent)" : "var(--text-secondary)",
                cursor: "none", letterSpacing: "0.1em",
                borderBottom: active === link ? "1px solid var(--accent)" : "1px solid transparent",
                padding: "4px 0", transition: "color 0.3s, border-color 0.3s",
              }}
            >
              <span className="nav-label">{link}</span>
            </button>
          ))}
          <ThemeToggle />
        </div>

        {/* Hamburger */}
        <button className="mobile-hamburger" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: "var(--accent)", fontSize: "1.4rem", cursor: "none", display: "none" }}>
          {menuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            style={{
              position: "fixed", top: 0, right: 0, bottom: 0, width: "72vw",
              background: "var(--bg-secondary)", borderLeft: "1px solid var(--border)",
              zIndex: 800, padding: "80px 32px 32px",
              display: "flex", flexDirection: "column", gap: 28,
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button key={link} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(link)}
                style={{ background: "none", border: "none", fontFamily: "'JetBrains Mono', monospace", fontSize: "1.15rem", fontWeight: 600, color: active === link ? "var(--accent)" : "var(--text-primary)", textAlign: "left", cursor: "none", letterSpacing: "0.05em" }}>
                {link}
              </motion.button>
            ))}
            <ThemeToggle />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
