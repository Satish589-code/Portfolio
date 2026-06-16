import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        padding: "6px 12px",
        cursor: "none",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.75rem",
        color: "var(--text-secondary)",
        transition: "var(--transition)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.span
        animate={{ opacity: isDark ? 1 : 0.4 }}
        transition={{ duration: 0.3 }}
      >
        🌙
      </motion.span>

      {/* pill track */}
      <span
        style={{
          width: 32,
          height: 16,
          background: "var(--border)",
          borderRadius: 8,
          position: "relative",
          display: "inline-block",
        }}
      >
        <motion.span
          animate={{ x: isDark ? 2 : 16 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          style={{
            position: "absolute",
            top: 2,
            left: 0,
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: "var(--accent)",
          }}
        />
      </span>

      <motion.span
        animate={{ opacity: isDark ? 0.4 : 1 }}
        transition={{ duration: 0.3 }}
      >
        ☀️
      </motion.span>
    </button>
  );
}
