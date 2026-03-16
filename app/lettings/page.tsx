"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CircularGallery from "../components/CircularGallery";

const features = [
  { icon: "⌂", title: "Tenant Matching", body: "We carefully vet and match tenants to your property — referencing, credit checks, and employment verification included." },
  { icon: "◎", title: "Rent Collection", body: "Automated monthly rent collection with full arrears management and transparent landlord reporting." },
  { icon: "✦", title: "Inventory Services", body: "Detailed check-in and check-out inventories with photographic evidence to protect your deposit." },
  { icon: "◈", title: "Legal Compliance", body: "We keep your tenancy fully compliant — EPC, gas safety, EICR, deposit protection and more." },
  { icon: "◉", title: "Maintenance", body: "24/7 maintenance reporting with a trusted network of vetted contractors at competitive rates." },
  { icon: "◐", title: "Renewals", body: "Proactive tenancy renewal management to minimise void periods and maximise your rental yield." },
];

const listings = [
  { area: "Marylebone", type: "2 Bed Apartment", price: "£3,500 pcm", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80" },
  { area: "Kensington", type: "1 Bed Studio", price: "£2,200 pcm", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80" },
  { area: "Mayfair", type: "3 Bed Penthouse", price: "£8,500 pcm", img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80" },
  { area: "Bayswater", type: "2 Bed Flat", price: "£2,900 pcm", img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80" },
];

/* ── Hero ── */
function LettingsHero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(bgRef.current, { scale: 1.1, duration: 1.6 })
        .from(h1Ref.current, { y: 80, opacity: 0, duration: 1 }, "-=1")
        .from(subRef.current, { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(pillsRef.current!.children, { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.4");
    });
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ position: "relative", height: "100vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
      <div ref={bgRef} style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&q=85')",
        backgroundSize: "cover", backgroundPosition: "center",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />
      <div style={{ position: "relative", padding: "0 64px", maxWidth: 800 }}>
        <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em", marginBottom: 20 }}>
          RESIDENTIAL LETTINGS — CENTRAL LONDON
        </p>
        <h1 ref={h1Ref} className="font-bebas display-text" style={{ fontSize: "clamp(72px,10vw,140px)", lineHeight: 0.92, color: "#f5f5f0", marginBottom: 28 }}>
          YOUR NEXT HOME<br />AWAITS
        </h1>
        <p ref={subRef} className="font-inter" style={{ fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,0.7)", maxWidth: 460, lineHeight: 1.7, marginBottom: 36 }}>
          Premium rental properties across Marylebone, Kensington and Mayfair. Short-term, long-term, furnished and unfurnished.
        </p>
        <div ref={pillsRef} style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["1 Bed", "2 Bed", "3 Bed", "Penthouse", "Short-Term"].map(t => (
            <span key={t} className="font-inter" style={{ padding: "8px 18px", border: "1px solid rgba(255,255,255,0.3)", fontSize: 11, color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em", cursor: "pointer", transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
            >{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const galleryItems = listings.map(l => ({
  image: l.img,
  text: `${l.type} · ${l.price}`,
}));

/* ── Featured Listings ── */
function LettingsListings() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(headRef.current, { y: 50, opacity: 0, duration: 0.8 });
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="properties" ref={sectionRef} style={{ background: "var(--black)", padding: "120px 0 0" }}>
      {/* Header */}
      <div style={{ padding: "0 64px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
        <div>
          <p className="font-jetbrains" style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", marginBottom: 16 }}>AVAILABLE NOW</p>
          <h2 ref={headRef} className="font-bebas display-text" style={{ fontSize: "clamp(48px,6vw,88px)", color: "var(--white)", lineHeight: 0.92 }}>
            FEATURED<br />PROPERTIES
          </h2>
        </div>
        <p className="font-inter" style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", maxWidth: 260, textAlign: "right", lineHeight: 1.7, fontWeight: 300 }}>
          Drag or scroll to explore — {listings.length} properties across Central London
        </p>
      </div>

      {/* CircularGallery — full width, tall enough for the arc */}
      <div style={{ width: "100%", height: 600 }}>
        <CircularGallery
          items={galleryItems}
          bend={3}
          textColor="#f5f5f0"
          borderRadius={0.06}
          font="bold 28px sans-serif"
          scrollSpeed={2.5}
          scrollEase={0.06}
        />
      </div>

      {/* Listing meta strip below gallery */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderTop: "1px solid var(--border-dark)" }}>
        {listings.map((l, i) => (
          <div key={i} style={{
            padding: "28px 32px",
            borderLeft: i > 0 ? "1px solid var(--border-dark)" : "none",
          }}>
            <p className="font-jetbrains" style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 8 }}>{l.area.toUpperCase()}</p>
            <p className="font-bebas" style={{ fontSize: 20, color: "var(--white)", marginBottom: 4 }}>{l.type}</p>
            <p className="font-inter" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 300 }}>{l.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Features ── */
function LettingsFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(headRef.current, { x: -60, opacity: 0, duration: 0.9 })
        .from(gridRef.current!.children, { y: 40, opacity: 0, stagger: 0.1, duration: 0.6 }, "-=0.5");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} style={{ background: "var(--white)", padding: "120px 64px", color: "var(--black)" }}>
      <p className="font-jetbrains" style={{ fontSize: 11, letterSpacing: "0.2em", color: "rgba(0,0,0,0.4)", marginBottom: 16 }}>LANDLORD SERVICES</p>
      <h2 ref={headRef} className="font-bebas display-text" style={{ fontSize: "clamp(52px,7vw,100px)", lineHeight: 0.92, marginBottom: 72 }}>
        EVERYTHING YOUR<br />TENANCY NEEDS
      </h2>
      <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "48px 64px" }}>
        {features.map((f, i) => (
          <div key={i} style={{ borderTop: "1px solid rgba(0,0,0,0.12)", paddingTop: 28 }}>
            <div style={{ fontSize: 22, marginBottom: 14, color: "var(--black)" }}>{f.icon}</div>
            <div className="font-bebas" style={{ fontSize: 24, marginBottom: 10 }}>{f.title}</div>
            <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(0,0,0,0.6)", lineHeight: 1.7 }}>{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── CTA ── */
function LettingsCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(contentRef.current, { y: 60, opacity: 0, duration: 1, ease: "power3.out" });
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 75%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="cta" ref={sectionRef} style={{
      position: "relative", padding: "160px 64px", overflow: "hidden",
      backgroundImage: "url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1600&q=80')",
      backgroundSize: "cover", backgroundPosition: "center",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.72)" }} />
      <div ref={contentRef} style={{ position: "relative", textAlign: "center" }}>
        <h2 className="font-bebas display-text" style={{ fontSize: "clamp(60px,9vw,130px)", color: "var(--white)", lineHeight: 0.92, marginBottom: 28 }}>
          LET YOUR PROPERTY<br />WITH CONFIDENCE
        </h2>
        <p className="font-inter" style={{ fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.6)", maxWidth: 480, margin: "0 auto 48px", lineHeight: 1.8 }}>
          From finding the right tenant to managing the day-to-day — we handle everything so you don't have to.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <a href="tel:02074024455" className="font-inter"
            style={{ padding: "14px 40px", background: "var(--white)", color: "var(--black)", fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textDecoration: "none", transition: "opacity 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
          >CALL US NOW</a>
          <a href="/management#included" className="font-inter"
            style={{ padding: "14px 40px", border: "1px solid rgba(255,255,255,0.5)", color: "var(--white)", fontSize: 12, letterSpacing: "0.1em", textDecoration: "none", transition: "background 0.25s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >LETTING GUIDE</a>
        </div>
      </div>
    </section>
  );
}

export default function LettingsPage() {
  return (
    <main>
      <LettingsHero />
      <LettingsListings />
      <LettingsFeatures />
      <LettingsCTA />
    </main>
  );
}
