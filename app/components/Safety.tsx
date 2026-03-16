"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const annotations = [
  { label: "Client Money Protection Certificate — fully compliant",   top: "18%",    right: "8%",  align: "right" as const, fromX:  80 },
  { label: "Member of The Property Ombudsman scheme",                  top: "18%",    left:  "8%",  align: "left"  as const, fromX: -80 },
  { label: "MyDeposits & DPS registered — tenant deposits protected",  bottom: "18%", right: "8%",  align: "right" as const, fromX:  80 },
  { label: "Listed on Zoopla, OnTheMarket & PrimeLocation",            bottom: "18%", left:  "8%",  align: "left"  as const, fromX: -80 },
];

export default function Safety() {
  const sectionRef  = useRef<HTMLElement>(null);
  const bgRef       = useRef<HTMLDivElement>(null);
  const headingRef  = useRef<HTMLParagraphElement>(null);
  const dotRefs     = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(dotRefs.current, { opacity: 0, x: (i) => annotations[i].fromX });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          onEnter:     () => tl.play(),
          onLeaveBack: () => tl.reverse(),
          onEnterBack: () => tl.play(),
        },
        paused: true,
        defaults: { ease: "power3.out" },
      });

      tl.from(bgRef.current,     { scale: 1.06, duration: 1.2 })
        .from(headingRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.8")
        .to(dotRefs.current,      { opacity: 1, x: 0, duration: 0.6, stagger: 0.15 }, "-=0.4");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--black)", minHeight: "70vh", position: "relative", overflow: "hidden" }}>
      <div ref={bgRef} style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1600&q=80')",
        backgroundSize: "cover", backgroundPosition: "center",
        filter: "grayscale(1)",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />

      <div style={{ position: "relative", zIndex: 2, padding: "80px 64px", minHeight: "70vh" }}>
        <p ref={headingRef} className="font-inter" style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "clamp(22px, 2.4vw, 32px)",
          fontWeight: 600, color: "var(--white2)",
          width: "clamp(240px, 28vw, 360px)",
          lineHeight: 1.35, textAlign: "center",
          zIndex: 3,
        }}>
          Trusted, regulated, and fully accredited in Central London
        </p>

        {annotations.map((a, i) => (
          <div
            key={i}
            ref={el => { dotRefs.current[i] = el; }}
            style={{
              position: "absolute",
              top: a.top, bottom: a.bottom, left: a.left, right: a.right,
              display: "flex", alignItems: "center",
              gap: 8, flexDirection: a.align === "right" ? "row-reverse" : "row",
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--white2)", flexShrink: 0 }} />
            <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.3)", flexShrink: 0 }} />
            <span className="font-inter" style={{ fontSize: 11, color: "var(--white2)", maxWidth: 180, lineHeight: 1.4, textAlign: a.align }}>
              {a.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
