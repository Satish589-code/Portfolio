import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const interactiveSelector = "a, button, h1, h2, h3, .section-heading";

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };

    const onClick = () => {
      if (!ringRef.current) return;
      ringRef.current.classList.add("clicked");
      setTimeout(() => ringRef.current?.classList.remove("clicked"), 400);
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const animate = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.1);
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.1);
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const setHoverState = (target) => {
      const el = target?.closest?.(interactiveSelector);
      if (!el) return;

      const isHeading = el.matches("h1,h2,h3,.section-heading");
      if (isHeading) {
        ringRef.current?.classList.add("on-heading");
        ringRef.current?.classList.remove("hovered");
      } else {
        ringRef.current?.classList.add("hovered");
        ringRef.current?.classList.remove("on-heading");
      }
    };

    const clearHoverState = (target, relatedTarget) => {
      const currentEl = target?.closest?.(interactiveSelector);
      const nextEl = relatedTarget?.closest?.(interactiveSelector);

      if (!currentEl || currentEl === nextEl) return;

      ringRef.current?.classList.remove("hovered", "on-heading");
    };

    const onOver = (e) => setHoverState(e.target);
    const onOut = (e) => clearHoverState(e.target, e.relatedTarget);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
