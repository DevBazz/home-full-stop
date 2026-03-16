"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef  = useRef<HTMLElement>(null);
  const labelRef    = useRef<HTMLParagraphElement>(null);
  const boldRef     = useRef<HTMLSpanElement>(null);
  const mutedRef    = useRef<HTMLSpanElement>(null);
  const linkRef     = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          onEnter:     () => tl.play(),
          onLeaveBack: () => tl.reverse(),
          onEnterBack: () => tl.play(),
        },
        paused: true,
        defaults: { ease: "power3.out" },
      });

      tl.from(labelRef.current,  { x: -40, opacity: 0, duration: 0.6 })
        .from(boldRef.current,   { y: 40,  opacity: 0, duration: 0.8 }, "-=0.3")
        .from(mutedRef.current,  { y: 30,  opacity: 0, duration: 0.8 }, "-=0.5")
        .from(linkRef.current,   { opacity: 0, duration: 0.5 }, "-=0.3");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--black)", padding: "80px 64px" }}>
      <p ref={labelRef} className="font-jetbrains" style={{ fontSize: 11, color: "var(--grey-muted)", marginBottom: 32 }}>
        // our philosophy
      </p>
      <div style={{ maxWidth: 780 }}>
        <p style={{ lineHeight: 1.5 }}>
          <span ref={boldRef} className="font-inter" style={{ fontSize: 28, fontWeight: 600, color: "var(--white2)", display: "inline" }}>
            Home Fullstop was established in 2005 as an independently owned property agency, specialising in flats and houses in Central London —{" "}
          </span>
          <span ref={mutedRef} className="font-inter" style={{ fontSize: 20, fontWeight: 300, color: "var(--grey-muted)", display: "inline" }}>
            providing bespoke solutions for the property market, from acquisitions, sales and rentals to full property management. We pride ourselves on being 100% customer focused. You will only have to contact us once — thereafter we automatically keep you abreast of new properties coming to market that suit your requirements.
          </span>
        </p>
        <a
          ref={linkRef}
          href="https://www.homefullstop.com/overview.htm"
          target="_blank" rel="noopener noreferrer"
          className="font-inter"
          style={{ display: "inline-block", marginTop: 24, fontSize: 14, fontWeight: 300, color: "var(--grey-muted)", textDecoration: "none", borderBottom: "1px solid transparent", transition: "border-color 0.3s, color 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--grey-muted)"; e.currentTarget.style.color = "var(--white2)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.color = "var(--grey-muted)"; }}
        >
          (read our overview)
        </a>
      </div>
    </section>
  );
}
