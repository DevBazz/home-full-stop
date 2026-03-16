"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BounceCards from "../components/BounceCards";

/* ── data ── */
const stats = [
  { num: "£2.4B+", label: "Properties Sold" },
  { num: "18+", label: "Years in London" },
  { num: "97%", label: "Asking Price Achieved" },
  { num: "42", label: "Days Avg. to Sell" },
];

const steps = [
  { n: "01", title: "Valuation", body: "We provide a precise, data-driven market appraisal of your property — no guesswork, no inflated figures." },
  { n: "02", title: "Preparation", body: "Professional photography, floor plans, and a bespoke marketing strategy tailored to your property." },
  { n: "03", title: "Marketing", body: "Listed on Rightmove, Zoopla, OnTheMarket plus our curated off-market buyer network." },
  { n: "04", title: "Negotiation", body: "We handle all offers and negotiations, securing the best possible price on your behalf." },
  { n: "05", title: "Completion", body: "Full legal liaison and progression through to exchange and completion — we stay with you every step." },
];

const areas = [
  { name: "Marylebone", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80" },
  { name: "Kensington", img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80" },
  { name: "Mayfair", img: "https://images.unsplash.com/photo-1520986606214-8b456906c813?w=600&q=80" },
  { name: "Bayswater", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
];

/* ── Hero ── */
function SalesHero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(bgRef.current, { scale: 1.1, duration: 1.6 })
        .from(h1Ref.current, { y: 80, opacity: 0, duration: 1 }, "-=1")
        .from(subRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.6, ease: "back.out(1.7)" }, "-=0.4");
    });
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ position: "relative", height: "100vh", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
      <div ref={bgRef} style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=85')",
        backgroundSize: "cover", backgroundPosition: "center",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }} />
      <div style={{ position: "relative", padding: "0 64px 80px", maxWidth: 900 }}>
        <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em", marginBottom: 20 }}>
          CENTRAL LONDON — RESIDENTIAL SALES
        </p>
        <h1 ref={h1Ref} className="font-bebas display-text" style={{ fontSize: "clamp(72px,10vw,140px)", lineHeight: 0.92, color: "#f5f5f0", marginBottom: 28 }}>
          FIND YOUR<br />PERFECT HOME
        </h1>
        <p ref={subRef} className="font-inter" style={{ fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,0.7)", maxWidth: 480, lineHeight: 1.7, marginBottom: 36 }}>
          Expert sales across Marylebone, Kensington and Mayfair. We match buyers with exceptional properties — on and off market.
        </p>
        <a ref={ctaRef} href="https://www.homefullstop.com/properties.aspx?mode=0&showsearch=1" target="_blank" rel="noopener noreferrer"
          className="font-inter"
          style={{ display: "inline-block", padding: "14px 36px", border: "1px solid rgba(255,255,255,0.6)", color: "#f5f5f0", fontSize: 12, letterSpacing: "0.12em", textDecoration: "none", transition: "background 0.3s, color 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#f5f5f0"; e.currentTarget.style.color = "#0a0a0a"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#f5f5f0"; }}
        >
          VIEW PROPERTIES
        </a>
      </div>
    </section>
  );
}

/* ── Stats ── */
function SalesStats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(itemRefs.current, {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="properties" style={{ background: "var(--black2)", padding: "100px 64px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2 }}>
        {stats.map((s, i) => (
          <div key={i} ref={el => { itemRefs.current[i] = el; }}
            style={{ padding: "48px 32px", borderLeft: i > 0 ? "1px solid var(--border-dark)" : "none" }}>
            <div className="font-bebas" style={{ fontSize: "clamp(52px,6vw,88px)", color: "var(--white)", lineHeight: 1 }}>{s.num}</div>
            <div className="font-inter" style={{ fontSize: 12, color: "var(--grey-muted)", letterSpacing: "0.1em", marginTop: 8 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Process ── */
function SalesProcess() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(labelRef.current, { x: -30, opacity: 0, duration: 0.6 })
        .from(headRef.current, { y: 50, opacity: 0, duration: 0.8 }, "-=0.3")
        .from(lineRef.current, { scaleX: 0, duration: 1, ease: "power2.inOut", transformOrigin: "left" }, "-=0.4")
        .from(stepRefs.current, { y: 40, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.6");

      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(),
        onLeaveBack: () => tl.reverse(),
        onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} style={{ background: "var(--white)", padding: "120px 64px", color: "var(--black)" }}>
      <p ref={labelRef} className="font-jetbrains" style={{ fontSize: 11, letterSpacing: "0.2em", color: "rgba(0,0,0,0.4)", marginBottom: 16 }}>
        THE PROCESS
      </p>
      <h2 ref={headRef} className="font-bebas display-text" style={{ fontSize: "clamp(52px,7vw,100px)", lineHeight: 0.92, marginBottom: 60 }}>
        HOW WE SELL<br />YOUR PROPERTY
      </h2>
      <div ref={lineRef} style={{ height: 1, background: "rgba(0,0,0,0.15)", marginBottom: 60 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 32 }}>
        {steps.map((s, i) => (
          <div key={i} ref={el => { stepRefs.current[i] = el; }}
            style={{ paddingTop: 24, borderTop: "2px solid var(--black)" }}>
            <div className="font-bebas" style={{ fontSize: 48, color: "rgba(0,0,0,0.15)", lineHeight: 1 }}>{s.n}</div>
            <div className="font-bebas" style={{ fontSize: 22, color: "var(--black)", marginTop: 8, marginBottom: 12 }}>{s.title}</div>
            <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(0,0,0,0.6)", lineHeight: 1.7 }}>{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Areas ── */
function SalesAreas() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(headRef.current, { x: -60, opacity: 0, duration: 0.9 })
        .from(rightRef.current, { x: 60, opacity: 0, duration: 0.9 }, "-=0.6");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(),
        onLeaveBack: () => tl.reverse(),
        onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  const areaImages = areas.map(a => a.img);

  return (
    <section id="areas" ref={sectionRef} style={{ background: "var(--black)", padding: "120px 64px", overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>

        {/* Left — heading + area list */}
        <div ref={headRef}>
          <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", marginBottom: 20 }}>WHERE WE OPERATE</p>
          <h2 className="font-bebas display-text" style={{ fontSize: "clamp(52px,7vw,100px)", color: "var(--white)", lineHeight: 0.92, marginBottom: 56 }}>
            OUR CORE<br />AREAS
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {areas.map((a, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "20px 0",
                borderTop: "1px solid var(--border-dark)",
                borderBottom: i === areas.length - 1 ? "1px solid var(--border-dark)" : "none",
              }}>
                <span className="font-bebas" style={{ fontSize: 28, color: "var(--white)", letterSpacing: "0.04em" }}>{a.name}</span>
                <span className="font-inter" style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em" }}>CENTRAL LONDON</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — BounceCards */}
        <div ref={rightRef} style={{ display: "flex", justifyContent: "center" }}>
          <BounceCards
            images={areaImages}
            containerWidth={520}
            containerHeight={420}
            animationDelay={0}
            animationStagger={0.09}
            easeType="elastic.out(1, 0.75)"
            enableHover
            transformStyles={[
              "rotate(8deg) translate(-160px)",
              "rotate(4deg) translate(-80px)",
              "rotate(-2deg)",
              "rotate(-9deg) translate(80px)",
              "rotate(3deg) translate(160px)",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ── CTA ── */
function SalesCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(textRef.current, { y: 60, opacity: 0, duration: 1, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 75%",
        onEnter: () => tl.play(),
        onLeaveBack: () => tl.reverse(),
        onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="cta" ref={sectionRef} style={{ background: "var(--black2)", padding: "140px 64px", textAlign: "center" }}>
      <div ref={textRef}>
        <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.2em", marginBottom: 24 }}>
          READY TO SELL?
        </p>
        <h2 className="font-bebas display-text" style={{ fontSize: "clamp(60px,9vw,130px)", color: "var(--white)", lineHeight: 0.92, marginBottom: 36 }}>
          BOOK A FREE<br />VALUATION TODAY
        </h2>
        <p className="font-inter" style={{ fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.55)", maxWidth: 500, margin: "0 auto 48px", lineHeight: 1.8 }}>
          Our team will visit your property and provide an honest, accurate market appraisal — completely free of charge.
        </p>
        <a href="tel:02074024455" className="font-inter"
          style={{ display: "inline-block", padding: "16px 48px", background: "var(--white)", color: "var(--black)", fontSize: 12, fontWeight: 500, letterSpacing: "0.12em", textDecoration: "none", transition: "background 0.3s, color 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--white)"; e.currentTarget.style.outline = "1px solid var(--white)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--white)"; e.currentTarget.style.color = "var(--black)"; e.currentTarget.style.outline = "none"; }}
        >
          CALL 020 7402 4455
        </a>
      </div>
    </section>
  );
}

export default function SalesPage() {
  return (
    <main>
      <SalesHero />
      <SalesStats />
      <SalesProcess />
      <SalesAreas />
      <SalesCTA />
    </main>
  );
}
