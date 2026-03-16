"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

type FooterLink = { label: string; href: string; external?: boolean };

const footerLinks: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "Sales", href: "/sales" },
      { label: "Lettings", href: "/lettings" },
      { label: "Block Management", href: "/management#block" },
      { label: "Property Management", href: "/management#property" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Meet the Team", href: "/about#team" },
      { label: "Our Values", href: "/about#values" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/HomeFullstop", external: true },
      { label: "Instagram", href: "https://www.instagram.com/home_fullstop/", external: true },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCrYbmFO4--jKj3idz40xKTw", external: true },
      { label: "X / Twitter", href: "https://twitter.com/Homefullstop", external: true },
    ],
  },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(topRef.current!.children, { y: 40, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out" })
        .from(bottomRef.current, { opacity: 0, duration: 0.5 }, "-=0.2");
      ScrollTrigger.create({
        trigger: footerRef.current, start: "top 90%",
        onEnter: () => tl.play(),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} style={{ background: "var(--black2)", borderTop: "1px solid var(--border-dark)" }}>
      <div ref={topRef} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 64, padding: "80px 64px 64px" }}>

        {/* Brand column */}
        <div>
          <Link href="/" className="font-bebas"
            style={{ fontSize: 20, color: "var(--white)", letterSpacing: "0.15em", textDecoration: "none", display: "block", marginBottom: 20 }}>
            HOME FULLSTOP
          </Link>
          <p className="font-inter" style={{ fontSize: 12, fontWeight: 300, color: "rgba(255,255,255,0.45)", lineHeight: 1.9, maxWidth: 280, marginBottom: 28 }}>
            Independent estate agents specialising in residential sales, lettings and property management across Central London since 2005.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <a href="tel:02074024455" className="font-inter"
              style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--white)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
            >020 7402 4455</a>
            <a href="mailto:info@homefullstop.com" className="font-inter"
              style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--white)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
            >info@homefullstop.com</a>
            <p className="font-inter" style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 300, marginTop: 4 }}>
              30 Seymour Place, London W1H 7NP
            </p>
          </div>
        </div>

        {/* Link columns */}
        {footerLinks.map(col => (
          <div key={col.heading}>
            <p className="font-jetbrains" style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 20 }}>
              {col.heading.toUpperCase()}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {col.links.map(l => (
                l.external ? (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="font-inter"
                    style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = "var(--white)"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                  >{l.label}</a>
                ) : (
                  <Link key={l.label} href={l.href}
                    className="font-inter"
                    style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = "var(--white)"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                  >{l.label}</Link>
                )
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Accreditations */}
      <div style={{ padding: "0 64px 40px", display: "flex", gap: 32, alignItems: "center" }}>
        {["TPO", "ARLA Propertymark", "MyDeposits", "CMP"].map(a => (
          <span key={a} className="font-inter"
            style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: "0.12em", padding: "6px 14px", border: "1px solid rgba(255,255,255,0.08)" }}>
            {a}
          </span>
        ))}
      </div>

      {/* Bottom bar */}
      <div ref={bottomRef} style={{ borderTop: "1px solid var(--border-dark)", padding: "20px 64px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p className="font-inter" style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontWeight: 300 }}>
          © {new Date().getFullYear()} Home Fullstop Ltd · Registered in England · All rights reserved
        </p>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy Policy", "Terms of Use", "Cookie Policy"].map(t => (
            <span key={t} className="font-inter"
              style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", cursor: "default" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
