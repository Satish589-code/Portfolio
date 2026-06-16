import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiCopy, FiCheck, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import portfolioData from "../data/portfolioData";

const initialFormData = {
  from_name: "",
  from_email: "",
  message: "",
};

function hasEmailJsConfig() {
  const { serviceId, templateId, publicKey } = portfolioData.emailjs;

  return [serviceId, templateId, publicKey].every(
    (value) => value && !value.startsWith("YOUR_")
  );
}

function Toast({ message, type }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.22 }}
      style={{
        position: "fixed",
        bottom: 100,
        left: "50%",
        transform: "translateX(-50%)",
        background: "var(--bg-card)",
        border: `1px solid ${type === "success" ? "var(--accent)" : "#ff4444"}`,
        borderRadius: "100px",
        color: type === "success" ? "var(--accent)" : "#ff4444",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.78rem",
        padding: "10px 28px",
        zIndex: 9998,
        boxShadow: type === "success" ? "var(--shadow-accent)" : "0 0 20px rgba(255,68,68,0.2)",
        whiteSpace: "nowrap",
        backdropFilter: "blur(12px)",
      }}
    >
      {message}
    </motion.div>
  );
}

function FloatingInput({ label, type = "text", name, required, value, onChange }) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.trim().length > 0;

  return (
    <div style={{ position: "relative", marginBottom: 32 }}>
      <label style={{
        position: "absolute",
        left: 14,
        top: focused || hasValue ? -10 : 14,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: focused || hasValue ? "0.64rem" : "0.82rem",
        color: focused ? "var(--accent)" : "var(--text-secondary)",
        transition: "all 0.22s ease",
        pointerEvents: "none",
        letterSpacing: "0.06em",
        background: focused || hasValue ? "var(--bg-secondary, var(--bg-primary))" : "transparent",
        padding: focused || hasValue ? "0 6px" : "0",
        borderRadius: 4,
        zIndex: 1,
      }}>
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={4}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "var(--bg-card)",
            border: `1px solid ${focused ? "var(--accent)" : "var(--border)"}`,
            borderRadius: "12px",
            color: "var(--text-primary)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.95rem",
            padding: "14px",
            resize: "none",
            outline: "none",
            boxSizing: "border-box",
            transition: "border-color 0.25s ease, box-shadow 0.25s ease",
            boxShadow: focused ? "0 0 0 3px rgba(0,255,178,0.07)" : "none",
          }}
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "var(--bg-card)",
            border: `1px solid ${focused ? "var(--accent)" : "var(--border)"}`,
            borderRadius: "12px",
            color: "var(--text-primary)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.95rem",
            padding: "14px",
            outline: "none",
            boxSizing: "border-box",
            transition: "border-color 0.25s ease, box-shadow 0.25s ease",
            boxShadow: focused ? "0 0 0 3px rgba(0,255,178,0.07)" : "none",
          }}
        />
      )}
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const emailJsReady = hasEmailJsConfig();

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      if (!emailJsReady) {
        try {
          await navigator.clipboard.writeText(portfolioData.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
          showToast("Form sending is not configured yet. Email address copied instead.", "error");
        } catch {
          showToast("Form sending is not configured yet. Use the email card to reach out directly.", "error");
        }
        return;
      }

      await emailjs.send(
        portfolioData.emailjs.serviceId,
        portfolioData.emailjs.templateId,
        formData,
        {
          publicKey: portfolioData.emailjs.publicKey,
        }
      );
      showToast("Message sent! I'll get back to you soon.", "success");
      setFormData(initialFormData);
    } catch {
      showToast("Something went wrong. Try emailing directly.", "error");
    } finally {
      setSending(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: <FiGithub />, label: "GitHub", href: portfolioData.github },
    { icon: <FiLinkedin />, label: "LinkedIn", href: portfolioData.linkedin },
    { icon: <FiMail />, label: "Email", href: `https://mail.google.com/mail/?view=cm&to=${portfolioData.email}` },
  ];

  return (
    <section id="contact">
      <AnimatePresence>{toast && <Toast message={toast.message} type={toast.type} />}</AnimatePresence>

      <div className="container" ref={ref}>
        <motion.h2
          className={`section-heading${inView ? " revealed" : ""}`}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="heading-inner">Contact</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          style={{
            color: "var(--text-secondary)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.82rem",
            marginBottom: 56,
            letterSpacing: "0.04em",
          }}
        >
          // Open to internships and entry-level roles
        </motion.p>

        <div
          style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, alignItems: "start" }}
          className="contact-grid"
        >
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <FloatingInput
              label="Name"
              name="from_name"
              required
              value={formData.from_name}
              onChange={handleFieldChange}
            />
            <FloatingInput
              label="Email"
              type="email"
              name="from_email"
              required
              value={formData.from_email}
              onChange={handleFieldChange}
            />
            <FloatingInput
              label="Message"
              type="textarea"
              name="message"
              required
              value={formData.message}
              onChange={handleFieldChange}
            />

            {!emailJsReady && (
              <p
                style={{
                  marginTop: -12,
                  marginBottom: 20,
                  color: "var(--text-secondary)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem",
                  lineHeight: 1.7,
                }}
              >
                Form delivery is not connected yet. Add valid EmailJS keys in{" "}
                <code>portfolioData.js</code>{" "}
                to enable sending, or use the email address card for now.
              </p>
            )}

            <motion.button
              type="submit"
              disabled={sending}
              whileHover={!sending ? { scale: 1.02, boxShadow: "0 0 28px rgba(0,255,178,0.3)" } : {}}
              whileTap={!sending ? { scale: 0.97 } : {}}
              style={{
                width: "100%",
                padding: "14px",
                background: sending ? "rgba(0,255,178,0.06)" : "transparent",
                border: "1px solid var(--accent)",
                borderRadius: "12px",
                color: "var(--accent)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
                cursor: sending ? "wait" : "pointer",
                transition: "background 0.3s ease, box-shadow 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              {sending ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    style={{ display: "inline-block" }}
                  >↻</motion.span>
                  SENDING...
                </>
              ) : (
                <>
                  {emailJsReady ? <FiSend style={{ fontSize: "0.9rem" }} /> : <FiCopy style={{ fontSize: "0.9rem" }} />}
                  {emailJsReady ? "SEND MESSAGE" : "COPY EMAIL TO CONTACT"}
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            {/* Email copy card */}
            <div style={{
              border: "1px solid var(--border)",
              borderRadius: "14px",
              padding: "16px 20px",
              background: "var(--bg-card)",
            }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.64rem",
                color: "var(--text-secondary)",
                marginBottom: 7,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}>
                Email
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.78rem",
                  color: "var(--accent)",
                  wordBreak: "break-all",
                }}>
                  {portfolioData.email}
                </span>
                <motion.button
                  onClick={copyEmail}
                  title="Copy email"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    background: copied ? "rgba(0,255,178,0.1)" : "none",
                    border: copied ? "1px solid rgba(0,255,178,0.3)" : "1px solid transparent",
                    borderRadius: "8px",
                    padding: "4px 6px",
                    color: copied ? "var(--accent)" : "var(--text-secondary)",
                    cursor: "pointer",
                    fontSize: "0.95rem",
                    flexShrink: 0,
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={copied ? "check" : "copy"}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.15 }}
                    >
                      {copied ? <FiCheck /> : <FiCopy />}
                    </motion.span>
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>

            {/* Social links */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {socialLinks.map(({ icon, label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  whileHover={{ x: 4, borderColor: "var(--accent)", color: "var(--accent)" }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.82rem",
                    padding: "12px 16px",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    background: "var(--bg-card)",
                    transition: "color 0.22s ease, border-color 0.22s ease",
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>{icon}</span>
                  {label}
                  <span style={{ marginLeft: "auto", fontSize: "0.75rem", opacity: 0.5 }}>↗</span>
                </motion.a>
              ))}
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.75 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 16px",
                border: "1px solid rgba(0,255,178,0.2)",
                borderRadius: "12px",
                background: "rgba(0,255,178,0.03)",
              }}
            >
              <motion.span
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", display: "inline-block", flexShrink: 0 }}
              />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.05em" }}>
                Available for opportunities
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
