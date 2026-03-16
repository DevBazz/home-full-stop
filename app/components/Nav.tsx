"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const navLinks = [
  { label: "Sales",      href: "/sales" },
  { label: "Lettings",   href: "/lettings" },
  { label: "Management", href: "/management" },
  { label: "About Us",   href: "/about" },
];

export default function Nav() {
  const wrapRef   = useRef<HTMLDivElement>(null);
  const navRef    = useRef<HTMLElement>(null);
  const pathname  = usePathname();
  const [scrolled, setScrolled] = useState(false);

  /* ── mount slide-down ── */
  useEffect(() => {
    gsap.from(wrapRef.current, {
      y: -100, opacity: 0, duration: 1,
      ease: "power4.out", delay: 0.15,
    });
  }, []);

  /* ── scroll listener → compact mode ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── animate glass pill on scroll state change ── */
  useEffect(() => {
    if (!navRef.current) return;
    gsap.to(navRef.current, {
      paddingTop:    scrolled ? 10 : 14,
      paddingBottom: scrolled ? 10 : 14,
      duration: 0.45,
      ease: "power2.inOut",
    });
  }, [scrolled]);

  const isHome = pathname === "/";

  return (
    /* outer wrapper — full width, pointer-events none so page is clickable through gaps */
    <div
      ref={wrapRef}
      style={{
        position: "fixed", top: 20, left: 0, right: 0,
        zIndex: 200,
        display: "flex", justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <nav
        ref={navRef}
        data-glass
        style={{
          pointerEvents: "auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: 8,
          /* liquid glass */
          background: "rgba(18,18,18,0.55)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
          borderRadius: 999,
          padding: "14px 10px 14px 24px",
          /* width: never full-screen */
          width: "min(860px, calc(100vw - 48px))",
        }}
      >
        {/* Logo */}
        <Link href="/" className="font-bebas"
          style={{
            color: "#fff", fontSize: 14, letterSpacing: "0.18em",
            textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0,
          }}
        >
          HOME FULLSTOP
        </Link>

        {/* Centre tagline — hidden when scrolled */}
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 1, opacity: scrolled ? 0 : 0.45,
          transition: "opacity 0.35s ease",
          pointerEvents: "none", flexShrink: 1, overflow: "hidden",
        }}>
          <span className="font-inter" style={{ fontSize: 10, fontWeight: 300, color: "var(--white)", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
            Est. 2005 — Central London
          </span>
          <span className="font-inter" style={{ fontSize: 10, fontWeight: 300, color: "var(--white)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
            Marylebone · Kensington · Mayfair
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
          {navLinks.map(n => {
            const active = pathname === n.href;
            return (
              <Link key={n.label} href={n.href} className="font-inter"
                style={{
                  fontSize: 12, letterSpacing: "0.05em", textDecoration: "none",
                  padding: "7px 14px", borderRadius: 999,
                  color: active ? "#0a0a0a" : "rgba(255,255,255,0.65)",
                  background: active ? "rgba(245,245,240,0.92)" : "transparent",
                  transition: "background 0.25s, color 0.25s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={e => {
                  if (!active) {
                    e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.color = "#fff";
                  }
                }}
                onMouseLeave={e => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                  }
                }}
              >
                {n.label}
              </Link>
            );
          })}

          {/* Contact CTA pill */}
          <Link href="/contact" className="font-inter"
            style={{
              fontSize: 12, letterSpacing: "0.08em", textDecoration: "none",
              padding: "8px 18px", borderRadius: 999, marginLeft: 6,
              color: pathname === "/contact" ? "#0a0a0a" : "rgba(255,255,255,0.9)",
              background: pathname === "/contact"
                ? "rgba(245,245,240,0.92)"
                : "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.15)",
              transition: "background 0.25s, color 0.25s, border-color 0.25s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => {
              if (pathname !== "/contact") {
                e.currentTarget.style.background = "rgba(255,255,255,0.22)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              }
            }}
            onMouseLeave={e => {
              if (pathname !== "/contact") {
                e.currentTarget.style.background = "rgba(255,255,255,0.12)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              }
            }}
          >
            Contact
          </Link>
        </div>
      </nav>
    </div>
  );
}
