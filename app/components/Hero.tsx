"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import BlurText from "./BlurText";
import Link from "next/link";

export default function Hero() {
  const leftPanelRef  = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const ctaRef   = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // panels scale in from slightly zoomed
      gsap.from([leftPanelRef.current, rightPanelRef.current], {
        scale: 1.08, opacity: 0, duration: 1.6,
        ease: "power3.out", stagger: 0.15, delay: 0.1,
      });

      // headline lines 2 & 3 stagger up with clip (lines 1 & 4 use BlurText)
      const lines = [line2Ref, line3Ref].map(r => r.current);
      gsap.from(lines, {
        y: 80, opacity: 0, duration: 1,
        ease: "power3.out", stagger: 0.12, delay: 0.8,
      });

      // CTA circle pops in
      gsap.from(ctaRef.current, {
        scale: 0.6, opacity: 0, duration: 0.8,
        ease: "back.out(1.6)", delay: 1.1,
      });

      // caption fades
      gsap.from(captionRef.current, {
        opacity: 0, y: 12, duration: 0.8,
        ease: "power2.out", delay: 1.4,
      });

      // scroll hint — fade in then pulse line
      gsap.from(scrollHintRef.current, {
        opacity: 0, duration: 0.6, delay: 1.8,
      });
      gsap.to(scrollLineRef.current, {
        scaleY: 0, transformOrigin: "top center",
        duration: 0.9, ease: "power1.inOut",
        repeat: -1, yoyo: true, delay: 2,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100vh", position: "relative" }}>

      {/* Left panel */}
      <div ref={leftPanelRef} style={{ position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=90')",
          backgroundSize: "cover", backgroundPosition: "center 30%",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 100%)",
        }} />
      </div>

      {/* Right panel */}
      <div ref={rightPanelRef} style={{ position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1400&q=90')",
          backgroundSize: "cover", backgroundPosition: "center 40%",
          filter: "grayscale(1) contrast(1.1)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to left, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%)",
        }} />

        {/* Circle CTA */}
        <div
          ref={ctaRef}
          style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            width: 120, height: 120, borderRadius: "50%",
            background: "var(--white2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            textAlign: "center", cursor: "pointer",
            transition: "transform 0.3s ease", zIndex: 4,
          }}
          onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3, ease: "power2.out" })}
          onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: "power2.out" })}
        >
          <Link href="/contact" style={{ textDecoration: "none" }}>
            <span className="font-inter" style={{ fontSize: 11, fontWeight: 600, color: "#0a0a0a", textTransform: "uppercase", letterSpacing: "0.1em", lineHeight: 1.5 }}>
              BOOK A<br />VALUATION
            </span>
          </Link>
        </div>

        {/* Caption */}
        <p ref={captionRef} className="font-inter" style={{
          position: "absolute", bottom: "20%", right: 32, zIndex: 4,
          fontSize: 10, fontWeight: 300, color: "rgba(255,255,255,0.55)",
          textAlign: "right", maxWidth: 200, lineHeight: 1.7,
        }}>
          Independently owned since 2005 — your one stop shop for all property needs in Central London
        </p>
      </div>

      {/* Gradient scrim */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "52%", zIndex: 2, pointerEvents: "none",
        background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 50%, transparent 100%)",
      }} />

      {/* Headline */}
      <div style={{
        position: "absolute", bottom: "12%", left: 48, right: 48,
        zIndex: 3, pointerEvents: "none",
        fontFamily: "var(--font-bebas)",
        fontSize: "clamp(64px, 8.5vw, 124px)",
        color: "var(--white2)", lineHeight: 0.93,
        letterSpacing: "0.01em",
        textShadow: "0 2px 24px rgba(0,0,0,0.5)",
      }}>
        {/* Line 1 — BlurText animation */}
        <BlurText
          text="A PLACE"
          direction="top"
          animateBy="words"
          delay={120}
          stepDuration={0.5}
          threshold={0}
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(64px, 8.5vw, 124px)",
            color: "var(--white2)", lineHeight: 0.93,
            letterSpacing: "0.01em",
            textShadow: "0 2px 24px rgba(0,0,0,0.5)",
            margin: 0,
          }}
        />
        <div ref={line2Ref}>WHERE EXPERTISE</div>
        <div ref={line3Ref} style={{ paddingLeft: "10vw" }}>INTEGRITY</div>
        {/* Line 4 — BlurText animation */}
        <BlurText
          text="AND LONDON LIVING MEET"
          direction="bottom"
          animateBy="words"
          delay={80}
          stepDuration={0.45}
          threshold={0}
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(64px, 8.5vw, 124px)",
            color: "var(--white2)", lineHeight: 0.93,
            letterSpacing: "0.01em",
            textShadow: "0 2px 24px rgba(0,0,0,0.5)",
            margin: 0,
          }}
        />
      </div>

      {/* Scroll hint */}
      <div ref={scrollHintRef} style={{
        position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
        zIndex: 4, display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
      }}>
        <span className="font-jetbrains" style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em" }}>SCROLL</span>
        <div ref={scrollLineRef} style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)" }} />
      </div>

    </section>
  );
}
