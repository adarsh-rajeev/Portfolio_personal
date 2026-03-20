import { useEffect, useRef, useCallback } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const isVisible = useRef(false);

  const animate = useCallback(() => {
    // Lerp for smooth follow
    dotPos.current.x += (posRef.current.x - dotPos.current.x) * 0.35;
    dotPos.current.y += (posRef.current.y - dotPos.current.y) * 0.35;
    ringPos.current.x += (posRef.current.x - ringPos.current.x) * 0.15;
    ringPos.current.y += (posRef.current.y - ringPos.current.y) * 0.15;

    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${dotPos.current.x - 8}px, ${dotPos.current.y - 8}px, 0)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate3d(${ringPos.current.x - 24}px, ${ringPos.current.y - 24}px, 0)`;
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Hide on touch devices
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const onMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      if (!isVisible.current) {
        isVisible.current = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "0.5";
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("interactive");

      if (dotRef.current) {
        dotRef.current.style.width = isInteractive ? "32px" : "16px";
        dotRef.current.style.height = isInteractive ? "32px" : "16px";
      }
      if (ringRef.current) {
        ringRef.current.style.width = isInteractive ? "72px" : "48px";
        ringRef.current.style.height = isInteractive ? "72px" : "48px";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full bg-[#FF2E2E] pointer-events-none z-[9999] mix-blend-screen opacity-0"
        style={{ willChange: "transform", transition: "width 0.2s, height 0.2s" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-12 h-12 rounded-full border border-[#FFD400] pointer-events-none z-[9998] mix-blend-screen opacity-0"
        style={{ willChange: "transform", transition: "width 0.2s, height 0.2s, opacity 0.3s" }}
      />
    </>
  );
}
