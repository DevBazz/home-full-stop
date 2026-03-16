"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const team = [
  { name: "James Whitfield", role: "Director — Sales", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
  { name: "Sarah Okonkwo", role: "Head of Lettings", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
  { name: "Marcus Chen", role: "Block Management", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Priya Sharma", role: "Property Manager", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
];

const values = [
  { n: "01", title: "Transparency", body: "No hidden fees, no inflated valuations. We tell you exactly what to expect — and we deliver on it." },
  { n: "02", title: "Expertise", body: "18+ years of Central London market knowledge. We know every street, every building, every nuance." },
  { n: "03", title: "Dedication", body: "Your property is our priority. We are available when you need us — not just during office hours." },
  { n: "04", title: "Results", body: "97% of asking price achieved on average. Our track record speaks for itself." },
];

/* ── Hero ── */
function AboutHero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(bgRef.current, { scale: 1.08, duration: 1.8 })
        .from(labelRef.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.8")
        .from(h1Ref.current, { y: 80, opacity: 0, duration: 1 }, "-=0.5")
        .from(lineRef.current, { scaleX: 0, duration: 0.8, transformOrigin: "left", ease: "power2.inOut" }, "-=0.4")
        .from(quoteRef.current, { y: 20, opacity: 0, duration: 0.7 }, "-=0.3");
    });
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ position: "relative", height: "100vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
      <div ref={bgRef} style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1520986606214-8b456906c813?w=1600&q=85')",
        backgroundSize: "cover", backgroundPosition: "center",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.65)" }} />
      <div style={{ position: "relative", padding: "0 64px", maxWidth: 1100, width: "100%" }}>
        <p ref={labelRef} className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: "0.2em", marginBottom: 24 }}>
          EST. 2005 — 30 SEYMOUR PLACE, LONDON W1H 7NP
        </p>
        <h1 ref={h1Ref} className="font-bebas display-text" style={{ fontSize: "clamp(72px,11vw,160px)", lineHeight: 0.88, color: "#f5f5f0", marginBottom: 40 }}>
          MORE THAN<br />ESTATE AGENTS
        </h1>
        <div ref={lineRef} style={{ height: 1, background: "rgba(255,255,255,0.2)", marginBottom: 32, maxWidth: 600 }} />
        <p ref={quoteRef} className="font-inter" style={{ fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,0.65)", maxWidth: 560, lineHeight: 1.8 }}>
          We are a boutique Central London agency built on relationships, not transactions. Since 2005, we have helped thousands of clients buy, sell, rent and manage property across Marylebone, Kensington and Mayfair.
        </p>
      </div>
    </section>
  );
}

/* ── Story ── */
function AboutStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(imgRef.current, { scale: 1.06, opacity: 0, duration: 1.1 })
        .from(leftRef.current!.children, { y: 40, opacity: 0, stagger: 0.15, duration: 0.7 }, "-=0.7")
        .from(rightRef.current!.children, { y: 30, opacity: 0, stagger: 0.12, duration: 0.6 }, "-=0.5");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 65%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} style={{ background: "var(--white)", color: "var(--black)", padding: "120px 64px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div>
          <div ref={leftRef}>
            <p className="font-jetbrains" style={{ fontSize: 11, letterSpacing: "0.2em", color: "rgba(0,0,0,0.4)", marginBottom: 16 }}>OUR STORY</p>
            <h2 className="font-bebas display-text" style={{ fontSize: "clamp(52px,6vw,90px)", lineHeight: 0.92, marginBottom: 32 }}>
              BUILT ON<br />TRUST SINCE 2005
            </h2>
            <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(0,0,0,0.65)", lineHeight: 1.9, marginBottom: 20 }}>
              Home Fullstop was founded with a simple belief: that estate agency should be personal, honest, and results-driven. We started as a small team in Marylebone and have grown into one of Central London's most trusted independent agencies.
            </p>
            <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(0,0,0,0.65)", lineHeight: 1.9 }}>
              Today we offer a full suite of property services — from sales and lettings to block and property management — all under one roof at 30 Seymour Place.
            </p>
          </div>
        </div>
        <div>
          <div ref={imgRef} style={{ height: 560, overflow: "hidden", borderRadius: 2 }}>
            <div ref={rightRef} style={{ height: "100%", backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=85')", backgroundSize: "cover", backgroundPosition: "center" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Team ── */
function AboutTeam() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(headRef.current, { y: 60, opacity: 0, duration: 0.9 })
        .from(cardRefs.current, { y: 60, opacity: 0, stagger: 0.15, duration: 0.7 }, "-=0.5");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="team" ref={sectionRef} style={{ background: "var(--black)", padding: "120px 64px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64 }}>
        <h2 ref={headRef} className="font-bebas display-text" style={{ fontSize: "clamp(52px,7vw,100px)", color: "var(--white)", lineHeight: 0.92 }}>
          MEET THE<br />TEAM
        </h2>
        <span className="font-inter" style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", borderBottom: "1px solid rgba(255,255,255,0.2)", paddingBottom: 2 }}>Full team ↗</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {team.map((m, i) => (
          <div key={i} ref={el => { cardRefs.current[i] = el; }}
            style={{ overflow: "hidden", cursor: "pointer" }}
            onMouseEnter={e => gsap.to(e.currentTarget.querySelector(".team-img"), { scale: 1.06, duration: 0.5, ease: "power2.out" })}
            onMouseLeave={e => gsap.to(e.currentTarget.querySelector(".team-img"), { scale: 1, duration: 0.5, ease: "power2.out" })}
          >
            <div style={{ height: 340, overflow: "hidden" }}>
              <div className="team-img" style={{
                height: "100%",
                backgroundImage: `url('${m.img}')`,
                backgroundSize: "cover", backgroundPosition: "center top",
                filter: "grayscale(30%)",
              }} />
            </div>
            <div style={{ padding: "18px 0 0" }}>
              <div className="font-bebas" style={{ fontSize: 20, color: "var(--white)", letterSpacing: "0.03em" }}>{m.name}</div>
              <div className="font-inter" style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontWeight: 300, marginTop: 4, letterSpacing: "0.08em" }}>{m.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Values ── */
function AboutValues() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(headRef.current, { x: -60, opacity: 0, duration: 0.9 })
        .from(itemRefs.current, { y: 40, opacity: 0, stagger: 0.15, duration: 0.7 }, "-=0.5");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="values" ref={sectionRef} style={{ background: "var(--black2)", padding: "120px 64px" }}>
      <p className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.2em", marginBottom: 16 }}>OUR VALUES</p>
      <h2 ref={headRef} className="font-bebas display-text" style={{ fontSize: "clamp(52px,7vw,100px)", color: "var(--white)", lineHeight: 0.92, marginBottom: 72 }}>
        WHAT WE<br />STAND FOR
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
        {values.map((v, i) => (
          <div key={i} ref={el => { itemRefs.current[i] = el; }}
            style={{ padding: "40px 32px", borderLeft: i > 0 ? "1px solid var(--border-dark)" : "none" }}>
            <div className="font-bebas" style={{ fontSize: 52, color: "rgba(255,255,255,0.08)", lineHeight: 1, marginBottom: 8 }}>{v.n}</div>
            <div className="font-bebas" style={{ fontSize: 26, color: "var(--white)", marginBottom: 16 }}>{v.title}</div>
            <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>{v.body}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 80, paddingTop: 60, borderTop: "1px solid var(--border-dark)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="font-bebas" style={{ fontSize: 18, color: "var(--white)", letterSpacing: "0.1em" }}>HOME FULLSTOP</div>
          <div className="font-inter" style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 300, marginTop: 4 }}>30 Seymour Place, London W1H 7NP</div>
        </div>
        <a href="tel:02074024455" className="font-inter"
          style={{ padding: "12px 32px", border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.7)", fontSize: 12, textDecoration: "none", letterSpacing: "0.08em", transition: "all 0.25s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "var(--white)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
        >020 7402 4455</a>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutTeam />
      <AboutValues />
    </main>
  );
}
