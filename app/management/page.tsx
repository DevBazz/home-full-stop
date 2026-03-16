"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    tag: "BLOCK MANAGEMENT",
    headline: "FULL BUILDING\nOVERSIGHT",
    body: "We manage the entire building on behalf of freeholders and RMCs — service charge administration, major works, contractor management, section 20 compliance, and annual accounts.",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=85",
    href: "/management#block",
    dark: true,
  },
  {
    tag: "PROPERTY MANAGEMENT",
    headline: "HANDS-FREE\nLANDLORD",
    body: "Day-to-day management of your individual property: tenant liaison, quarterly inspections, maintenance coordination, rent collection, and full compliance management.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85",
    href: "/management#property",
    dark: false,
  },
];

const included = [
  "Service charge administration", "Maintenance coordination", "Contractor management",
  "Section 20 compliance", "Annual accounts preparation", "Quarterly inspections",
  "EPC & gas safety certificates", "Rent collection & arrears", "Tenant referencing",
  "24/7 emergency response", "Insurance management", "Lease advisory",
];

const accreditations = [
  { name: "TPO", full: "The Property Ombudsman" },
  { name: "ARLA", full: "Propertymark" },
  { name: "MyDeposits", full: "Deposit Protection" },
  { name: "CMP", full: "Client Money Protection" },
];

/* ── Hero ── */
function ManagementHero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(bgRef.current, { scale: 1.1, duration: 1.6 })
        .from(h1Ref.current, { y: 80, opacity: 0, duration: 1 }, "-=1")
        .from(subRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(tagsRef.current!.children, { y: 20, opacity: 0, stagger: 0.12, duration: 0.5 }, "-=0.3");
    });
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ position: "relative", height: "100vh", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
      <div ref={bgRef} style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85')",
        backgroundSize: "cover", backgroundPosition: "center",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)" }} />
      <div style={{ position: "relative", padding: "0 64px 80px", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "flex-end" }}>
          <div>
            <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em", marginBottom: 20 }}>
              PROPERTY & BLOCK MANAGEMENT
            </p>
            <h1 ref={h1Ref} className="font-bebas display-text" style={{ fontSize: "clamp(64px,9vw,130px)", lineHeight: 0.92, color: "#f5f5f0" }}>
              MANAGED WITH<br />PRECISION
            </h1>
          </div>
          <div>
            <p ref={subRef} className="font-inter" style={{ fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: 32 }}>
              From single apartments to entire residential blocks — our management team handles every detail so you can enjoy the returns without the headaches.
            </p>
            <div ref={tagsRef} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Block Management", "Property Management", "Serviced Apartments"].map(t => (
                <span key={t} className="font-inter" style={{ padding: "7px 16px", border: "1px solid rgba(255,255,255,0.25)", fontSize: 11, color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em" }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Single service panel ── */
function ServicePanel({ s, i }: { s: typeof services[0]; i: number }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(imgRef.current, { scale: 1.08, opacity: 0, duration: 1 })
        .from(textRef.current!.children, { y: 40, opacity: 0, stagger: 0.15, duration: 0.7 }, "-=0.6");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 65%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  const isEven = i % 2 === 0;
  const panelId = i === 0 ? "block" : "property";
  return (
    <div id={panelId} ref={sectionRef} style={{
      display: "grid", gridTemplateColumns: "1fr 1fr",
      background: s.dark ? "var(--black)" : "var(--white)",
      color: s.dark ? "var(--white)" : "var(--black)",
    }}>
      <div ref={imgRef} style={{
        order: isEven ? 0 : 1,
        backgroundImage: `url('${s.img}')`,
        backgroundSize: "cover", backgroundPosition: "center",
        minHeight: 560,
      }} />
      <div ref={textRef} style={{ padding: "80px 64px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <p className="font-jetbrains" style={{ fontSize: 10, letterSpacing: "0.2em", opacity: 0.45, marginBottom: 20 }}>{s.tag}</p>
        <h2 className="font-bebas display-text" style={{ fontSize: "clamp(48px,5vw,80px)", lineHeight: 0.92, marginBottom: 28, whiteSpace: "pre-line" }}>{s.headline}</h2>
        <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, lineHeight: 1.8, opacity: 0.65, maxWidth: 420, marginBottom: 36 }}>{s.body}</p>
        <a href="/management#cta" className="font-inter"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 500, textDecoration: "none", color: "inherit", borderBottom: `1px solid ${s.dark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)"}`, paddingBottom: 4, width: "fit-content", transition: "gap 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.gap = "14px"; }}
          onMouseLeave={e => { e.currentTarget.style.gap = "8px"; }}
        >Learn more ↗</a>
      </div>
    </div>
  );
}

/* ── Services ── */
function ManagementServices() {
  return (
    <section>
      {services.map((s, i) => <ServicePanel key={i} s={s} i={i} />)}
    </section>
  );
}

/* ── What's Included ── */
function ManagementIncluded() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(headRef.current, { y: 50, opacity: 0, duration: 0.9 })
        .from(gridRef.current!.children, { y: 30, opacity: 0, stagger: 0.07, duration: 0.5 }, "-=0.5");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="included" ref={sectionRef} style={{ background: "var(--black2)", padding: "120px 64px" }}>
      <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.2em", marginBottom: 16 }}>WHAT'S INCLUDED</p>
      <h2 ref={headRef} className="font-bebas display-text" style={{ fontSize: "clamp(52px,7vw,100px)", color: "var(--white)", lineHeight: 0.92, marginBottom: 72 }}>
        COMPREHENSIVE<br />COVERAGE
      </h2>
      <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
        {included.map((item, i) => (
          <div key={i} style={{
            padding: "28px 24px",
            borderTop: "1px solid var(--border-dark)",
            borderLeft: i % 4 !== 0 ? "1px solid var(--border-dark)" : "none",
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.3)", marginBottom: 14 }} />
            <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Accreditations + CTA ── */
function ManagementCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(leftRef.current, { x: -60, opacity: 0, duration: 0.9 })
        .from(rightRef.current, { x: 60, opacity: 0, duration: 0.9 }, "-=0.7");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="cta" ref={sectionRef} style={{ background: "var(--white)", padding: "120px 64px", color: "var(--black)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div ref={leftRef}>
          <p className="font-jetbrains" style={{ fontSize: 11, letterSpacing: "0.2em", color: "rgba(0,0,0,0.4)", marginBottom: 16 }}>ACCREDITATIONS</p>
          <h2 className="font-bebas display-text" style={{ fontSize: "clamp(48px,6vw,88px)", lineHeight: 0.92, marginBottom: 48 }}>
            TRUSTED &<br />REGULATED
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {accreditations.map((a, i) => (
              <div key={i} style={{ padding: "20px 24px", border: "1px solid rgba(0,0,0,0.1)" }}>
                <div className="font-bebas" style={{ fontSize: 22, marginBottom: 4 }}>{a.name}</div>
                <div className="font-inter" style={{ fontSize: 11, color: "rgba(0,0,0,0.5)", fontWeight: 300 }}>{a.full}</div>
              </div>
            ))}
          </div>
        </div>
        <div ref={rightRef}>
          <h3 className="font-bebas display-text" style={{ fontSize: "clamp(40px,5vw,72px)", lineHeight: 0.92, marginBottom: 24 }}>
            DISCUSS YOUR<br />REQUIREMENTS
          </h3>
          <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(0,0,0,0.6)", lineHeight: 1.8, marginBottom: 36 }}>
            Whether you manage a single flat or a large residential block, our team will tailor a management package to your exact needs.
          </p>
          <a href="tel:02074024455" className="font-inter"
            style={{ display: "inline-block", padding: "14px 40px", background: "var(--black)", color: "var(--white)", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textDecoration: "none", transition: "opacity 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "0.8"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
          >020 7402 4455</a>
        </div>
      </div>
    </section>
  );
}

export default function ManagementPage() {
  return (
    <main>
      <ManagementHero />
      <ManagementServices />
      <ManagementIncluded />
      <ManagementCTA />
    </main>
  );
}
