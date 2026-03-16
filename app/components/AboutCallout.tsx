"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutCallout() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef   = useRef<HTMLParagraphElement>(null);
  const textRef    = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          onEnter:     () => tl.play(),
          onLeaveBack: () => tl.reverse(),
          onEnterBack: () => tl.play(),
        },
        paused: true,
        defaults: { ease: "power3.out" },
      });

      tl.from(labelRef.current, { opacity: 0, y: 20, duration: 0.5 })
        .from(textRef.current,  { opacity: 0, y: 50, duration: 0.9 }, "-=0.2");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--grey-marble)", padding: "80px 64px", textAlign: "center" }}>
      <p ref={labelRef} className="font-jetbrains" style={{ fontSize: 11, color: "rgba(0,0,0,0.5)", marginBottom: 32 }}>
        // About Home Fullstop
      </p>
      <p ref={textRef} className="font-inter" style={{
        fontSize: 28, fontWeight: 500, color: "#0a0a0a",
        maxWidth: 680, margin: "0 auto", lineHeight: 1.5,
      }}>
        A boutique real estate business built on flexibility, expertise, and a complete professional service covering all aspects of the London property market
      </p>
    </section>
  );
}
