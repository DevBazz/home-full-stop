"use client";
import { useState } from "react";

export default function ContactForm() {
  const [topic, setTopic] = useState("Book a valuation");

  return (
    <section id="contact" style={{ background: "var(--black)", padding: "100px 64px" }}>
      <div style={{
        maxWidth: 560, margin: "0 auto",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid var(--border-dark)",
        borderRadius: 4, padding: 48,
      }}>
        <p className="font-inter" style={{ fontSize: 18, fontWeight: 500, color: "var(--white2)", textAlign: "center", marginBottom: 8 }}>
          Get in touch
        </p>
        <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "var(--grey-muted)", textAlign: "center", marginBottom: 4 }}>
          30 Seymour Place, London, W1H 7NP
        </p>
        <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "var(--grey-muted)", textAlign: "center", marginBottom: 24 }}>
          <a href="tel:02074024455" style={{ color: "var(--grey-muted)", textDecoration: "none" }}>020 7402 4455</a>
          {" · "}
          <a href="mailto:info@homefullstop.com" style={{ color: "var(--grey-muted)", textDecoration: "none" }}>info@homefullstop.com</a>
        </p>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginBottom: 32 }} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 28 }}>
          <div>
            <label className="font-inter" style={{ fontSize: 11, color: "var(--grey-muted)", display: "block", marginBottom: 4 }}>Name*</label>
            <input type="text" placeholder="Your name" />
          </div>
          <div>
            <label className="font-inter" style={{ fontSize: 11, color: "var(--grey-muted)", display: "block", marginBottom: 4 }}>Phone*</label>
            <input type="tel" placeholder="+44 (0) 000 000 0000" />
          </div>
        </div>

        <div style={{ marginBottom: 28 }}>
          <label className="font-inter" style={{ fontSize: 11, color: "var(--grey-muted)", display: "block", marginBottom: 4 }}>Email*</label>
          <input type="email" placeholder="your@email.com" />
        </div>

        <div style={{ marginBottom: 32 }}>
          <p className="font-inter" style={{ fontSize: 11, color: "var(--grey-muted)", marginBottom: 12 }}>How can we help?*</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["Book a valuation", "Find a property to buy", "Find a property to rent", "Property management enquiry", "General enquiry"].map(t => (
              <label key={t} className="font-inter" style={{ fontSize: 13, color: "var(--white2)", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
                {t}
              </label>
            ))}
          </div>
        </div>

        <button
          style={{
            width: "100%", background: "var(--white2)", color: "var(--black)",
            border: "none", borderRadius: 24, padding: "14px 0",
            fontFamily: "var(--font-inter)", fontSize: 14, fontWeight: 500,
            cursor: "pointer", transition: "background 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "#e8e0d0")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--white2)")}
        >
          Send Message
        </button>

        {/* Social links */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 28 }}>
          {[
            { label: "Facebook", href: "https://www.facebook.com/HomeFullstop" },
            { label: "Instagram", href: "https://www.instagram.com/home_fullstop/" },
            { label: "YouTube", href: "https://www.youtube.com/channel/UCrYbmFO4--jKj3idz40xKTw" },
            { label: "X / Twitter", href: "https://twitter.com/Homefullstop" },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="font-inter"
              style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--white2)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
            >{s.label}</a>
          ))}
        </div>
      </div>

      {/* Footer strip */}
      <div style={{ textAlign: "center", marginTop: 60 }}>
        <p className="font-inter" style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", lineHeight: 1.8 }}>
          © 2026 Home Fullstop · 30 Seymour Place, London W1H 7NP · Registered in England<br />
          Member of The Property Ombudsman · Client Money Protection Certificate held
        </p>
      </div>
    </section>
  );
}
