"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { q: "What areas of London do you cover?", a: "Our main focus is Central London — Marylebone, Kensington, Mayfair, Bayswater, Vauxhall and surrounding areas. Being a boutique agency, we are flexible and can assist with properties across Greater London and beyond when required." },
  { q: "How do I get a sales or rental valuation?", a: "Simply call us on 020 7402 4455 or email info@homefullstop.com to arrange a free, no-obligation valuation. You can also book directly via our website. Our team will assess your property and provide an accurate market appraisal." },
  { q: "What property management services do you offer?", a: "We offer a comprehensive range: contract negotiation, managing landlord relations, home maintenance, EPC/gas/electricity certificates, introduction to solicitors, quarterly inspections, rent collection, basic repairs coverage, and inventory services on check-out." },
  { q: "Are you a member of any regulatory bodies?", a: "Yes. Home Fullstop is a member of The Property Ombudsman (TPO) scheme and holds a Client Money Protection (CMP) certificate. Tenant deposits are protected through MyDeposits and the Deposit Protection Service (DPS). Our certificates are available on request." },
  { q: "What makes Home Fullstop different from other Central London agents?", a: "We are independently owned and 100% customer focused. Our team has over 120 combined years of experience in the London property market. You will only need to contact us once — we proactively match you with suitable properties and handle everything from there, making the process hassle-free from day one." },
];

function FAQRow({ q, a, active, onClick }: { q: string; a: string; active: boolean; onClick: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const arrowRef   = useRef<HTMLSpanElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) setHeight(active ? contentRef.current.scrollHeight : 0);
    if (arrowRef.current) gsap.to(arrowRef.current, { rotation: active ? 45 : 0, duration: 0.3, ease: "power2.out" });
  }, [active]);

  return (
    <div style={{ borderTop: "1px solid var(--border-light)" }}>
      <button onClick={onClick} style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left",
      }}
        onMouseEnter={e => gsap.to(e.currentTarget.querySelector(".faq-q"), { x: 6, duration: 0.25, ease: "power2.out" })}
        onMouseLeave={e => gsap.to(e.currentTarget.querySelector(".faq-q"), { x: 0, duration: 0.25, ease: "power2.out" })}
      >
        <span className="faq-q font-inter" style={{ fontSize: 16, fontWeight: 400, color: "var(--black)", display: "inline-block" }}>{q}</span>
        <span ref={arrowRef} style={{ fontSize: 24, color: "var(--grey-mid)", flexShrink: 0, marginLeft: 16, display: "inline-block" }}>↗</span>
      </button>
      <div ref={contentRef} style={{ height, overflow: "hidden", transition: "height 0.4s ease" }}>
        <div style={{ display: "flex", gap: 24, paddingBottom: 24 }}>
          <div style={{
            width: 80, flexShrink: 0, height: 80,
            backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&q=80')",
            backgroundSize: "cover", backgroundPosition: "center",
            filter: "grayscale(1)", borderRadius: 2,
          }} />
          <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(0,0,0,0.6)", lineHeight: 1.7 }}>{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [active, setActive] = useState(-1);
  const sectionRef  = useRef<HTMLElement>(null);
  const labelRef    = useRef<HTMLParagraphElement>(null);
  const introRef    = useRef<HTMLParagraphElement>(null);
  const rowsRef     = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // intro block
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
      tl.from(labelRef.current, { x: -30, opacity: 0, duration: 0.5 })
        .from(introRef.current, { y: 40,  opacity: 0, duration: 0.8 }, "-=0.3");

      // rows stagger
      const rowEls = rowsRef.current?.querySelectorAll(".faq-row-item");
      if (rowEls) {
        const tl2 = gsap.timeline({
          scrollTrigger: {
            trigger: rowsRef.current,
            start: "top 82%",
            onEnter:     () => tl2.play(),
            onLeaveBack: () => tl2.reverse(),
            onEnterBack: () => tl2.play(),
          },
          paused: true,
        });
        tl2.from(rowEls, { y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" });
      }

      // headline
      const tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 90%",
          onEnter:     () => tl3.play(),
          onLeaveBack: () => tl3.reverse(),
          onEnterBack: () => tl3.play(),
        },
        paused: true,
      });
      tl3.from(headlineRef.current, { y: 80, opacity: 0, duration: 0.9, ease: "power3.out" });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--white)", padding: "80px 64px" }}>
      <p ref={labelRef} className="font-jetbrains" style={{ fontSize: 11, color: "var(--grey-mid)", marginBottom: 32 }}>
        // Honesty
      </p>
      <p ref={introRef} className="font-inter" style={{ fontSize: 20, fontWeight: 400, color: "var(--black)", maxWidth: 780, lineHeight: 1.6, marginBottom: 48 }}>
        We answer your questions honestly, openly, and without hidden details — because choosing a home or trusting an agent with your property is a serious decision. Here you&apos;ll find clear explanations and facts you can rely on.
      </p>
      <div ref={rowsRef}>
        {faqs.map((f, i) => (
          <div key={i} className="faq-row-item">
            <FAQRow {...f} active={active === i} onClick={() => setActive(active === i ? -1 : i)} />
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid var(--border-light)" }} />
      <div ref={headlineRef} className="font-bebas display-text" style={{
        fontSize: "clamp(80px,14vw,200px)", color: "var(--black)",
        lineHeight: 0.9, marginTop: 40, overflow: "hidden",
      }}>
        CONNECT WITH US
      </div>
    </section>
  );
}
