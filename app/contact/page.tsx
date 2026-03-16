"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const topics = [
  { id: "valuation",   label: "Book a Valuation" },
  { id: "buy",         label: "Buy a Property" },
  { id: "rent",        label: "Rent a Property" },
  { id: "management",  label: "Management Enquiry" },
  { id: "general",     label: "General Enquiry" },
];

const socials = [
  { label: "Facebook",   href: "https://www.facebook.com/HomeFullstop" },
  { label: "Instagram",  href: "https://www.instagram.com/home_fullstop/" },
  { label: "YouTube",    href: "https://www.youtube.com/channel/UCrYbmFO4--jKj3idz40xKTw" },
  { label: "X / Twitter",href: "https://twitter.com/Homefullstop" },
];

/* ── Floating label input ── */
function FloatField({
  label, type = "text", placeholder = " ", rows,
}: {
  label: string; type?: string; placeholder?: string; rows?: number;
}) {
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(false);
  const lineRef = useRef<HTMLDivElement>(null);

  const handleFocus = () => {
    setFocused(true);
    gsap.to(lineRef.current, { scaleX: 1, duration: 0.4, ease: "power3.out" });
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFocused(false);
    setFilled(e.target.value.length > 0);
    if (!e.target.value) gsap.to(lineRef.current, { scaleX: 0, duration: 0.3, ease: "power2.in" });
  };

  const active = focused || filled;
  const sharedStyle: React.CSSProperties = {
    width: "100%", background: "transparent", border: "none", outline: "none",
    color: "var(--white2)", fontFamily: "var(--font-inter)", fontSize: 14,
    fontWeight: 300, padding: "22px 0 8px", resize: "none",
  };

  return (
    <div style={{ position: "relative", paddingBottom: 2 }}>
      <label style={{
        position: "absolute", left: 0, top: active ? 4 : 18,
        fontSize: active ? 10 : 13, letterSpacing: active ? "0.15em" : "0.04em",
        color: focused ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)",
        fontFamily: "var(--font-jetbrains)", transition: "all 0.25s ease",
        pointerEvents: "none", textTransform: "uppercase",
      }}>
        {label}
      </label>

      {rows ? (
        <textarea rows={rows} placeholder={placeholder}
          style={sharedStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      ) : (
        <input type={type} placeholder={placeholder}
          style={sharedStyle}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      )}

      {/* Static base line */}
      <div style={{ height: 1, background: "rgba(255,255,255,0.1)", position: "relative" }}>
        {/* Animated active line */}
        <div ref={lineRef} style={{
          position: "absolute", inset: 0,
          background: "var(--white)",
          transformOrigin: "left", transform: "scaleX(0)",
        }} />
      </div>
    </div>
  );
}

/* ── Hero ── */
function ContactHero() {
  const bgRef   = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const h1Ref   = useRef<HTMLHeadingElement>(null);
  const subRef  = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(bgRef.current, { scale: 1.08, duration: 1.8 })
        .from(labelRef.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.9")
        .from(h1Ref.current,   { y: 80, opacity: 0, duration: 1   }, "-=0.5")
        .from(subRef.current,  { y: 30, opacity: 0, duration: 0.8 }, "-=0.5");
    });
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ position: "relative", height: "60vh", minHeight: 480, overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
      <div ref={bgRef} style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=85')",
        backgroundSize: "cover", backgroundPosition: "center 30%",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)" }} />
      <div style={{ position: "relative", padding: "0 64px 72px" }}>
        <p ref={labelRef} className="font-jetbrains" style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: "0.22em", marginBottom: 20 }}>
          GET IN TOUCH — WE'D LOVE TO HEAR FROM YOU
        </p>
        <h1 ref={h1Ref} className="font-bebas display-text" style={{ fontSize: "clamp(72px,10vw,140px)", lineHeight: 0.9, color: "#f5f5f0", marginBottom: 20 }}>
          LET'S TALK<br />PROPERTY
        </h1>
        <p ref={subRef} className="font-inter" style={{ fontSize: 14, fontWeight: 300, color: "rgba(255,255,255,0.55)", maxWidth: 460, lineHeight: 1.8 }}>
          Whether you're buying, selling, renting or need management advice — our team is ready to help.
        </p>
      </div>
    </section>
  );
}

/* ── Main form section ── */
function ContactFormSection() {
  const [topic, setTopic] = useState("valuation");
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(leftRef.current,  { x: -50, opacity: 0, duration: 1,   ease: "power3.out" })
        .from(rightRef.current, { x:  50, opacity: 0, duration: 1,   ease: "power3.out" }, "-=0.8");
      ScrollTrigger.create({
        trigger: sectionRef.current, start: "top 70%",
        onEnter: () => tl.play(), onLeaveBack: () => tl.reverse(), onEnterBack: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--black)", padding: "100px 64px 120px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 96, alignItems: "start" }}>

        {/* ── LEFT: Form ── */}
        <div ref={leftRef}>
          <p className="font-jetbrains" style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.22em", marginBottom: 16 }}>SEND A MESSAGE</p>
          <h2 className="font-bebas display-text" style={{ fontSize: "clamp(44px,5vw,76px)", color: "var(--white)", lineHeight: 0.92, marginBottom: 52 }}>
            HOW CAN WE<br />HELP YOU?
          </h2>

          {submitted ? (
            /* ── Success state ── */
            <div style={{ padding: "48px 0", textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 20 }}>✦</div>
              <p className="font-bebas" style={{ fontSize: 32, color: "var(--white)", marginBottom: 12 }}>MESSAGE SENT</p>
              <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
                Thank you for getting in touch. A member of our team will respond within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: 32 }}>

              {/* Name + Phone */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                <FloatField label="Full Name" />
                <FloatField label="Phone" type="tel" />
              </div>

              {/* Email */}
              <FloatField label="Email Address" type="email" />

              {/* Topic pills */}
              <div>
                <p className="font-jetbrains" style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 16 }}>
                  HOW CAN WE HELP?
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {topics.map(t => {
                    const active = topic === t.id;
                    return (
                      <button
                        key={t.id} type="button"
                        onClick={() => setTopic(t.id)}
                        style={{
                          padding: "9px 18px",
                          border: `1px solid ${active ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.12)"}`,
                          background: active ? "rgba(255,255,255,0.08)" : "transparent",
                          color: active ? "var(--white)" : "rgba(255,255,255,0.4)",
                          fontFamily: "var(--font-inter)", fontSize: 11,
                          letterSpacing: "0.06em", cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}}
                        onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <FloatField label="Your Message" rows={4} />

              {/* Submit */}
              <div style={{ paddingTop: 8 }}>
                <button type="submit"
                  style={{
                    width: "100%", padding: "18px 0",
                    background: "var(--white)", color: "var(--black)",
                    border: "1px solid var(--white)",
                    fontFamily: "var(--font-inter)", fontSize: 12,
                    fontWeight: 600, letterSpacing: "0.14em",
                    cursor: "pointer", transition: "background 0.3s, color 0.3s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--white)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "var(--white)"; e.currentTarget.style.color = "var(--black)"; }}
                >
                  SEND MESSAGE
                  <span style={{ fontSize: 16, lineHeight: 1 }}>→</span>
                </button>
                <p className="font-inter" style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", textAlign: "center", marginTop: 14, fontWeight: 300 }}>
                  We respond within one business day
                </p>
              </div>
            </form>
          )}
        </div>

        {/* ── RIGHT: Info panel ── */}
        <div ref={rightRef} style={{ display: "flex", flexDirection: "column", gap: 0 }}>

          {/* Map */}
          <div style={{ overflow: "hidden", marginBottom: 2 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.8!2d-0.1627!3d51.5175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760548e5b8c4b1%3A0x1!2s30+Seymour+Place%2C+London+W1H+7NP!5e0!3m2!1sen!2suk!4v1"
              width="100%" height="280"
              style={{ border: 0, display: "block", filter: "grayscale(100%) invert(88%) contrast(85%)", opacity: 0.85 }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact details grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "rgba(255,255,255,0.06)", marginBottom: 2 }}>
            {[
              { label: "ADDRESS",  value: "30 Seymour Place\nLondon W1H 7NP", href: undefined },
              { label: "PHONE",    value: "020 7402 4455",         href: "tel:02074024455" },
              { label: "EMAIL",    value: "info@homefullstop.com", href: "mailto:info@homefullstop.com" },
              { label: "HOURS",    value: "Mon–Fri 9am–6pm\nSat 10am–4pm", href: undefined },
            ].map((d, i) => (
              <div key={i} style={{ background: "var(--black)", padding: "24px 24px 28px" }}>
                <p className="font-jetbrains" style={{ fontSize: 9, color: "rgba(255,255,255,0.28)", letterSpacing: "0.22em", marginBottom: 10 }}>{d.label}</p>
                {d.href ? (
                  <a href={d.href} className="font-inter"
                    style={{ fontSize: 12, fontWeight: 300, color: "rgba(255,255,255,0.65)", textDecoration: "none", whiteSpace: "pre-line", lineHeight: 1.7, transition: "color 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
                  >{d.value}</a>
                ) : (
                  <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(255,255,255,0.65)", whiteSpace: "pre-line", lineHeight: 1.7 }}>{d.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Services quick-links */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "rgba(255,255,255,0.06)" }}>
            {[
              { label: "Sales",      href: "/sales" },
              { label: "Lettings",   href: "/lettings" },
              { label: "Management", href: "/management" },
              { label: "About Us",   href: "/about" },
            ].map((s, i) => (
              <a key={i} href={s.href} className="font-bebas"
                style={{
                  background: "var(--black2)", padding: "18px 16px",
                  fontSize: 15, color: "rgba(255,255,255,0.45)",
                  textDecoration: "none", letterSpacing: "0.04em",
                  textAlign: "center", transition: "background 0.2s, color 0.2s",
                  display: "block",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "var(--white)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "var(--black2)"; e.currentTarget.style.color = "rgba(255,255,255,0.45)"; }}
              >{s.label}</a>
            ))}
          </div>

          {/* Social row */}
          <div style={{ marginTop: 2, background: "var(--black2)", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <p className="font-jetbrains" style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", letterSpacing: "0.2em" }}>FOLLOW</p>
            <div style={{ display: "flex", gap: 28 }}>
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="font-inter"
                  style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "var(--white)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
                >{s.label}</a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactFormSection />
    </main>
  );
}
