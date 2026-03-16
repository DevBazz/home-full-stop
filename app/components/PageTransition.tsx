"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const STRIP_COUNT = 5;

const PAGE_LABELS: Record<string, string> = {
  "/": "Home",
  "/sales": "Sales",
  "/lettings": "Lettings",
  "/management": "Management",
  "/about": "About Us",
  "/contact": "Contact",
};

export default function PageTransition() {
  const pathname = usePathname();
  const stripsRef = useRef<(HTMLDivElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef<string>(pathname);
  const [label, setLabel] = useState("");
  const isFirstMount = useRef(true);

  useEffect(() => {
    // Skip animation on very first mount — page is already loaded
    if (isFirstMount.current) {
      isFirstMount.current = false;
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const dest = PAGE_LABELS[pathname] ?? "";
    setLabel(dest);

    const strips = stripsRef.current.filter(Boolean);
    const overlay = overlayRef.current;

    // Reset strips to top (off-screen above)
    gsap.set(strips, { yPercent: -100, display: "block" });
    gsap.set(overlay, { display: "block" });
    gsap.set(labelRef.current, { opacity: 0, y: 20 });

    const tl = gsap.timeline();

    // ── IN: strips cascade down to cover screen ──
    tl.to(strips, {
      yPercent: 0,
      duration: 0.55,
      stagger: 0.07,
      ease: "power4.inOut",
    })
    // label fades in at peak coverage
    .to(labelRef.current, {
      opacity: 1, y: 0,
      duration: 0.35,
      ease: "power2.out",
    }, "-=0.15")
    // brief hold
    .to({}, { duration: 0.25 })
    // label fades out
    .to(labelRef.current, {
      opacity: 0, y: -16,
      duration: 0.25,
      ease: "power2.in",
    })
    // ── OUT: strips cascade up to reveal new page ──
    .to(strips, {
      yPercent: 100,
      duration: 0.55,
      stagger: 0.07,
      ease: "power4.inOut",
    }, "-=0.1")
    .set([strips, overlay], { display: "none" });

  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
        display: "none",
      }}
    >
      {/* 5 vertical strips */}
      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        {Array.from({ length: STRIP_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={el => { stripsRef.current[i] = el; }}
            style={{
              flex: 1,
              height: "100%",
              background: i % 2 === 0 ? "var(--black)" : "var(--black2)",
              transform: "translateY(-100%)",
            }}
          />
        ))}
      </div>

      {/* Centred page label */}
      <div
        ref={labelRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <span
          className="font-jetbrains"
          style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.25em" }}
        >
          HOME FULLSTOP
        </span>
        <span
          className="font-bebas"
          style={{
            fontSize: "clamp(52px,8vw,110px)",
            color: "var(--white)",
            letterSpacing: "0.04em",
            lineHeight: 1,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
