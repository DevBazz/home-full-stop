"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const sectionRef   = useRef<HTMLElement>(null);
  const leftRef      = useRef<HTMLDivElement>(null);
  const sphereRef    = useRef<HTMLDivElement>(null);
  const rightTitleRef = useRef<HTMLDivElement>(null);
  const rightTextRef  = useRef<HTMLDivElement>(null);
  const bottomRef    = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      tl.from(leftRef.current,       { x: -80, opacity: 0, duration: 0.9 })
        .from(sphereRef.current,      { scale: 0.7, opacity: 0, duration: 1, ease: "back.out(1.4)" }, "-=0.6")
        .from(rightTitleRef.current,  { x: 80, opacity: 0, duration: 0.8 }, "-=0.7")
        .from(rightTextRef.current,   { x: 60, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(bottomRef.current,      { opacity: 0, y: 16, duration: 0.5 }, "-=0.3");

      // sphere: slow float animation
      gsap.to(sphereRef.current, {
        y: -18, duration: 3.5, ease: "sine.inOut",
        repeat: -1, yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--white)", minHeight: "90vh", position: "relative", overflow: "hidden" }}>

      <div ref={leftRef} className="font-bebas display-text" style={{
        position: "absolute", top: 80, left: 64, zIndex: 2,
        fontSize: 72, color: "var(--black)", lineHeight: 0.92,
      }}>
        OVER<br />120 YRS<br />COMBINED<br />EXPERTISE
      </div>

      <div ref={sphereRef} style={{
        position: "absolute", top: "10%", left: "50%", transform: "translateX(-20%)",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(ellipse at 30% 30%, #e8e8e8 0%, #aaa 35%, #555 65%, #222 100%)",
        boxShadow: "inset -20px -20px 60px rgba(0,0,0,0.5), inset 10px 10px 40px rgba(255,255,255,0.4), 0 40px 80px rgba(0,0,0,0.2)",
        zIndex: 1,
      }} />

      <div ref={rightTitleRef} className="font-bebas display-text" style={{
        position: "absolute", top: 80, right: 64, zIndex: 2,
        fontSize: 64, color: "var(--black)", lineHeight: 0.92, textAlign: "right",
      }}>
        ABOUT<br />US
      </div>

      <div ref={rightTextRef} style={{ position: "absolute", top: "38%", right: 64, zIndex: 2, maxWidth: 240 }}>
        <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(0,0,0,0.6)", lineHeight: 1.7, marginBottom: 24 }}>
          Home Fullstop consists of an active team of agents whose goal is to fulfil our clients&apos; property requirements efficiently. Being a boutique real estate business allows us to be flexible — our main area is London, but nothing stops us from finding you the right property elsewhere.
        </p>
        <p className="font-inter" style={{ fontSize: 16, fontWeight: 600, color: "var(--black)", marginBottom: 8 }}>Meet the team</p>
        <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(0,0,0,0.55)", lineHeight: 1.6, marginBottom: 20 }}>
          Knowledgeable, approachable, and dedicated to making your property journey hassle-free from day one.
        </p>
        <Link
          href="/about"
          style={{
            display: "inline-block",
            background: "var(--white2)", border: "1px solid var(--black)",
            borderRadius: 24, padding: "10px 24px",
            fontFamily: "var(--font-inter)", fontSize: 12,
            textDecoration: "none", color: "var(--black)",
            transition: "background 0.25s, transform 0.25s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#0a0a0a"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--white2)"; e.currentTarget.style.color = "var(--black)"; }}
        >
          Meet the team
        </Link>
      </div>

      <p ref={bottomRef} className="font-inter" style={{
        position: "absolute", bottom: 40, left: 64, zIndex: 2,
        fontSize: 12, fontStyle: "italic", color: "var(--grey-mid)",
      }}>
        your one stop shop for London property.
      </p>
    </section>
  );
}
