"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

const rows = [
  {
    label: "SALES",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=85",
    desc: "From acquisitions to completions — we discover suitable on- and off-market properties according to your criteria, arrange viewings at your leisure, and guide you through every step of the buying process in Central London.",
    href: "https://www.homefullstop.com/properties.aspx?mode=0&showsearch=1",
  },
  {
    label: "LETTINGS",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=700&q=85",
    desc: "Whether you are looking to rent a 1, 2 or 3 bedroom flat in Marylebone, Kensington or Bayswater — our team will match you with the right property. We also offer full tenant referencing, inventory services and rent collection.",
    href: "https://www.homefullstop.com/properties.aspx?mode=1",
  },
  {
    label: "BLOCK MANAGEMENT",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=85",
    desc: "Specialist block management services for residential buildings across Central London. We handle service charge administration, maintenance coordination, contractor management and compliance — so you don't have to.",
    href: "https://www.homefullstop.com/block-management-in-central-london.htm",
  },
  {
    label: "PROPERTY MANAGEMENT",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=85",
    desc: "Full day-to-day management of your property: contract negotiation, landlord relations, quarterly inspections, EPC and gas certificates, rent collection, basic repairs coverage, and inventory services on check-out.",
    href: "https://www.homefullstop.com/property-management.htm",
  },
  {
    label: "SERVICED APARTMENTS",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=85",
    desc: "Through our sister brand Mayfairstay, we offer premium serviced apartments in Mayfair and Central London — ideal for short-term stays, corporate lets, and international clients seeking a home away from home.",
    href: "https://www.mayfairstay.com/",
  },
];

/* ── Cursor image that follows the mouse ── */
function CursorImage({ imgRef, src }: { imgRef: React.RefObject<HTMLDivElement | null>; src: string }) {
  return (
    <div
      ref={imgRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 280,
        height: 190,
        pointerEvents: "none",
        zIndex: 9999,
        opacity: 0,
        borderRadius: 3,
        overflow: "hidden",
        willChange: "transform, opacity",
        boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
    </div>
  );
}

/* ── Single accordion row ── */
function AccordionRow({
  label, img, desc, href, active, onClick, cursorRef, onSrcChange,
}: {
  label: string; img: string; desc: string; href: string;
  active: boolean; onClick: () => void;
  cursorRef: React.RefObject<HTMLDivElement | null>;
  onSrcChange: (src: string) => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (contentRef.current) setHeight(active ? 400 : 0);
  }, [active]);

  /* mouse tracking */
  const onMouseEnter = useCallback(() => {
    const el = cursorRef.current;
    if (!el) return;
    onSrcChange(img);
    gsap.killTweensOf(el);
    gsap.to(el, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
  }, [img, cursorRef, onSrcChange]);

  const onMouseLeave = useCallback(() => {
    const el = cursorRef.current;
    if (!el) return;
    gsap.killTweensOf(el);
    gsap.to(el, { opacity: 0, scale: 0.92, duration: 0.3, ease: "power2.in" });
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, [cursorRef]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const el = cursorRef.current;
    if (!el) return;
    // offset so image appears to the right and slightly above cursor
    const x = e.clientX + 20;
    const y = e.clientY - 80;
    gsap.to(el, {
      x,
      y,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [cursorRef]);

  return (
    <div
      style={{ borderTop: "1px solid var(--border-light)", cursor: "none" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
    >
      <button
        onClick={onClick}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "24px 0",
          background: "none", border: "none", cursor: "none",
        }}
      >
        <span
          className="font-bebas"
          style={{
            fontSize: "clamp(36px, 4vw, 52px)",
            color: "var(--black)",
            letterSpacing: "0.02em",
            transition: "letter-spacing 0.3s ease",
          }}
        >
          {label}
        </span>
        <span style={{
          fontSize: 20, color: "var(--grey-mid)",
          transition: "transform 0.3s",
          transform: active ? "rotate(45deg)" : "rotate(0)",
        }}>+</span>
      </button>

      {/* Expand panel */}
      <div ref={contentRef} style={{ height, overflow: "hidden", transition: "height 0.4s ease" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 40, paddingBottom: 40 }}>
          <div style={{
            backgroundImage: `url('${img}')`, backgroundSize: "cover",
            backgroundPosition: "center", borderRadius: 2, minHeight: 280,
          }} />
          <div style={{ alignSelf: "center" }}>
            <p className="font-inter" style={{ fontSize: 13, fontWeight: 300, color: "rgba(0,0,0,0.6)", lineHeight: 1.7, marginBottom: 20 }}>
              {desc}
            </p>
            <a
              href={href} target="_blank" rel="noopener noreferrer"
              className="font-inter"
              style={{ fontSize: 12, fontWeight: 500, color: "var(--black)", textDecoration: "none", borderBottom: "1px solid var(--black)", paddingBottom: 2 }}
            >
              Learn more ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ── */
export default function Amenities() {
  const [active, setActive] = useState(-1);
  const [cursorSrc, setCursorSrc] = useState("");
  const cursorRef = useRef<HTMLDivElement>(null);

  return (
    <section style={{ background: "var(--white)", padding: "0 64px 80px", position: "relative" }}>

      {/* Floating cursor image — rendered once, shared across all rows */}
      <CursorImage imgRef={cursorRef} src={cursorSrc} />

      <div style={{ paddingTop: 80 }}>
        {rows.map((r, i) => (
          <AccordionRow
            key={i}
            {...r}
            active={active === i}
            onClick={() => setActive(active === i ? -1 : i)}
            cursorRef={cursorRef}
            onSrcChange={setCursorSrc}
          />
        ))}
        <div style={{ borderTop: "1px solid var(--border-light)" }} />
      </div>

      <p className="font-inter" style={{
        fontSize: 12, fontWeight: 300, color: "rgba(0,0,0,0.5)",
        textAlign: "center", maxWidth: 600, margin: "40px auto 0", lineHeight: 1.7,
      }}>
        We will be your one stop shop to handle all your property needs — providing you with the peace of mind that your requirements are dealt with in a friendly, professional and efficient manner.
      </p>

      <div className="font-bebas display-text" style={{
        fontSize: "clamp(80px,14vw,180px)", color: "var(--black)",
        lineHeight: 1, marginTop: 40, letterSpacing: "-0.01em",
        paddingBottom: "0.15em",
      }}>
        MORE THAN AGENTS
      </div>
    </section>
  );
}
